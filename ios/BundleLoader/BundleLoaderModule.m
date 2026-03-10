/**
 * BundleLoaderModule - Native module for loading additional JS bundles
 * into the running React Native JS context.
 *
 * This allows the Super App host to dynamically load sub-system bundles
 * at runtime without restarting the bridge.
 */
#import "BundleLoaderModule.h"
#import <React/RCTBridge.h>
#import <React/RCTBridge+Private.h>

// RCTCxxBridge exposes this method but does not declare it in public headers
@interface RCTCxxBridge (BundleLoader)
- (void)executeApplicationScript:(NSData *)script url:(NSURL *)url async:(BOOL)async;
@end

@implementation BundleLoaderModule

RCT_EXPORT_MODULE();

@synthesize bridge = _bridge;

/**
 * Load a JS bundle from a URL (remote or local file://) into the current JS context.
 *
 * @param urlString  The URL of the bundle to load.
 * @param resolve    Promise resolve callback.
 * @param reject     Promise reject callback.
 */
RCT_EXPORT_METHOD(loadBundle:(NSString *)urlString
                  resolve:(RCTPromiseResolveBlock)resolve
                  reject:(RCTPromiseRejectBlock)reject)
{
  NSURL *url = [NSURL URLWithString:urlString];
  if (!url) {
    reject(@"INVALID_URL", @"Invalid bundle URL", nil);
    return;
  }

  if ([url isFileURL]) {
    // Load from local filesystem
    NSError *error = nil;
    NSData *sourceData = [NSData dataWithContentsOfURL:url options:0 error:&error];
    if (error || !sourceData) {
      NSString *msg = error ? error.localizedDescription : @"Empty bundle data";
      reject(@"LOAD_FAILED", msg, error);
      return;
    }
    dispatch_async(dispatch_get_main_queue(), ^{
      @try {
        NSLog(@"[BundleLoader] executing script (file), url=%@, size=%lu", url, (unsigned long)sourceData.length);
        RCTCxxBridge *cxxBridge = (RCTCxxBridge *)self.bridge.batchedBridge;
        [cxxBridge executeApplicationScript:sourceData url:url async:NO];
        NSLog(@"[BundleLoader] script executed (file) OK");
        resolve(@(YES));
      } @catch (NSException *exception) {
        NSLog(@"[BundleLoader] EXEC_FAILED (file): %@", exception.reason);
        reject(@"EXEC_FAILED", exception.reason, nil);
      }
    });
  } else {
    // Load from remote server
    NSURLRequest *request = [NSURLRequest requestWithURL:url
                                             cachePolicy:NSURLRequestReloadIgnoringLocalCacheData
                                         timeoutInterval:30];
    NSURLSessionDataTask *task = [[NSURLSession sharedSession]
      dataTaskWithRequest:request
        completionHandler:^(NSData *sourceData, NSURLResponse *response, NSError *error) {
          if (error || !sourceData) {
            NSString *msg = error ? error.localizedDescription : @"Empty bundle data";
            reject(@"LOAD_FAILED", msg, error);
            return;
          }
          dispatch_async(dispatch_get_main_queue(), ^{
            @try {
              NSLog(@"[BundleLoader] executing script (remote), url=%@, size=%lu", url, (unsigned long)sourceData.length);
              RCTCxxBridge *cxxBridge = (RCTCxxBridge *)self.bridge.batchedBridge;
              [cxxBridge executeApplicationScript:sourceData url:url async:NO];
              NSLog(@"[BundleLoader] script executed (remote) OK");
              resolve(@(YES));
            } @catch (NSException *exception) {
              NSLog(@"[BundleLoader] EXEC_FAILED (remote): %@", exception.reason);
              reject(@"EXEC_FAILED", exception.reason, nil);
            }
          });
        }];
    [task resume];
  }
}

/**
 * Load a bundle from the app's main bundle (for pre-packaged sub-system bundles).
 *
 * @param bundleName  Name of the .bundle file (without extension) in the app resources.
 */
RCT_EXPORT_METHOD(loadBundleFromAsset:(NSString *)bundleName
                  resolve:(RCTPromiseResolveBlock)resolve
                  reject:(RCTPromiseRejectBlock)reject)
{
  NSURL *bundleURL = [[NSBundle mainBundle] URLForResource:bundleName withExtension:@"bundle"];
  if (!bundleURL) {
    reject(@"NOT_FOUND", [NSString stringWithFormat:@"Bundle '%@' not found in app resources", bundleName], nil);
    return;
  }

  [self loadBundle:[bundleURL absoluteString] resolve:resolve reject:reject];
}

@end
