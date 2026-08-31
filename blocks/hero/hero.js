export default function decorate(block) {
  const image = block.querySelector('img');

  if (image) {
    image.loading = 'eager';
  }
}
