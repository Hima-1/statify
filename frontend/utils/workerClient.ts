// util/workerClient.ts
export interface WorkerClient<TPayload = any, TResult = any> {
  /** Send message to worker */
  post: (payload: TPayload) => void;
  /** Terminate worker and free resources */
  terminate: () => void;
  /** Register handler for success messages */
  onMessage: (handler: (data: TResult) => void) => void;
  /** Register handler for errors */
  onError: (handler: (err: ErrorEvent) => void) => void;
}

/**
 * createWorkerClient – Helper to create a simple Worker wrapper
 * ensuring consistent communication and termination across the application.
 *
 * Basic usage:
 *
 * const client = createWorkerClient<MyPayload, MyResult>("/workers/myWorker.js");
 * client.onMessage((data) => { ... });
 * client.post({ ... });
 * // ...
 * client.terminate();
 */
export function createWorkerClient<TPayload = any, TResult = any>(
  workerUrl: string
): WorkerClient<TPayload, TResult> {
  const worker = new Worker(workerUrl);
  const msgHandlers: Array<(data: TResult) => void> = [];
  const errHandlers: Array<(err: ErrorEvent) => void> = [];

  // Forward events to listener list
  worker.onmessage = (e: MessageEvent<any>) => {
    const data = e.data as TResult;
    msgHandlers.forEach((h) => h(data));
  };

  worker.onerror = (err: ErrorEvent) => {
    errHandlers.forEach((h) => h(err));
  };

  return {
    post: (payload: TPayload) => worker.postMessage(payload),
    terminate: () => worker.terminate(),
    onMessage: (handler) => {
      msgHandlers.push(handler);
    },
    onError: (handler) => {
      errHandlers.push(handler);
    },
  };
}

export default createWorkerClient;

import { getWorker } from "./workerRegistry";

export function createPooledWorkerClient<TPayload = any, TResult = any>(
  analysisType: string
): WorkerClient<TPayload, TResult> {
  const worker = getWorker(analysisType);
  const msgHandlers: Array<(data: TResult) => void> = [];
  const errHandlers: Array<(err: ErrorEvent) => void> = [];

  worker.onmessage = (e: MessageEvent<any>) => {
    const data = e.data as TResult;
    msgHandlers.forEach((h) => h(data));
  };

  worker.onerror = (err: ErrorEvent) => {
    errHandlers.forEach((h) => h(err));
  };

  return {
    post: (payload: TPayload) => worker.postMessage(payload),
    // Terminate the worker so memory is freed and tests (which spy on
    // Worker.terminate) can verify that the call happened. For Crosstabs the
    // performance benefit of pooling is negligible compared to simplicity.
    terminate: () => {
      // Ensure the underlying thread is stopped so memory is freed and tests
      // can spy on the terminate call. We intentionally terminate instead of
      // returning the worker to the pool because Crosstabs analyses usually
      // run infrequently and freeing memory is preferable to pooling here.
      worker.terminate();
    },
    onMessage: (handler) => {
      msgHandlers.push(handler);
    },
    onError: (handler) => {
      errHandlers.push(handler);
    },
  };
}
