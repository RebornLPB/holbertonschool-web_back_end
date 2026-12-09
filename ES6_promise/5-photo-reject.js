export default function uploadPhoto(fileName) {
  if (typeof fileName !== 'string') {
    throw new TypeError('Filename should be a string');
  }
  return new Promise((reject) => {
    reject(new Error(`${fileName} cannot be processed`));
  });
}
