// Source - https://stackoverflow.com/a/45905199
export function debounce(func: () => void, delay: number) {
  let timer: NodeJS.Timeout;
  return function () {
    if (timer) clearTimeout(timer);
    timer = setTimeout(func, delay);
  };
}
