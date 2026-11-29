/** Join class names, skipping empty ones: cx('a', on && 'b'). */
export const cx = (...names) => names.filter(Boolean).join(' ');

/** URL of the largest copy of an image whose `files` are [[url, width], …], smallest first. */
export const largestFile = (image) => image.files[image.files.length - 1][0];
