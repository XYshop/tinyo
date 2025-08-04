export function throttle<T extends (...args: any[]) => any>(
  func: T,
  interval: number,
) {
  let lastTime = 0;

  return function (this: any, ...res: Parameters<T>) {
    const nowTime = new Date().getTime();

    if (nowTime - lastTime > interval) {
      lastTime = nowTime;
      func.apply(this, res);
    }
  };
}
