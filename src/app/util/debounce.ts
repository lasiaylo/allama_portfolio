// Source - https://stackoverflow.com/a/45905199
export function debounce(func: () => void, delay: number) {
  let timer: NodeJS.Timeout;
  const debounced = function () {
    if (timer) clearTimeout(timer);
    timer = setTimeout(func, delay);
  };
  debounced.cancel = function () {
    if (timer) clearTimeout(timer);
  };
  return debounced;
}
