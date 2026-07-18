const fs = require('fs');
const superagent = require('superagent');
const { resolve } = require('superagent/lib/request-base');
//
// fs.readFile(`${__dirname}/dog.txt`, (err, data) => {
//   console.log(`Breed: ${data}`);
//   //
//   superagent
//     .get(`https://dog.ceo/api/breed/${data}/images/random`)
//     .end((err, res) => {
//       if (err) return console.log(err.message);
//       console.log(res.body.message);
//       //
//       fs.writeFile('dog-img.txt', res.body.message, (err) => {
//         if (err) return console.log(err.message);
//         console.log('Random dog image saved to file.');
//       });
//     });
// });

// PROMISES
// fs.readFile(`${__dirname}/dog.txt`, (err, data) => {
//   console.log(`Breed: ${data}`);
//   //
//   superagent
//     .get(`https://dog.ceo/api/breed/${data}/images/random`)
//     .then((res) => {
//       console.log(res.body.message);
//       //
//       fs.writeFile('dog-img.txt', res.body.message, (err) => {
//         console.log('Random dog image saved to file.');
//       });
//     })
//     .catch((err) => {
//       console.log(err.message);
//     });
// });
//

const readFilePro = (file) => {
  return new Promise((resolve, reject) => {
    fs.readFile(file, (err, data) => {
      if (err) reject('File not found!!');
      resolve(data);
    });
  });
};

const writeFilePro = (file, data) => {
  new Promise((resolve, reject) => {
    fs.writeFile(file, data, (err) => {
      if (err) reject('Cold not write on file!!');
      resolve('success');
    });
  });
};

// ASYNC/AWAIT
const getDogPic = async () => {
  try {
    const data = await readFilePro(`${__dirname}/dog.txt`);
    console.log(`Breed: ${data}`);
    const resPro1 = superagent.get(
      `https://dog.ceo/api/breed/${data}/images/random`,
    );
    const resPro2 = superagent.get(
      `https://dog.ceo/api/breed/${data}/images/random`,
    );
    const resPro3 = superagent.get(
      `https://dog.ceo/api/breed/${data}/images/random`,
    );
    const all = await Promise.all([resPro1, resPro2, resPro3]);
    const images = all.map((el) => el.body.message);
    console.log(images);
    await writeFilePro('dog-img.txt', images.join('\n'));
    console.log('Random dog image saved to file.');
  } catch (err) {
    console.log(err.message);
  }
  // return '2: Ready 🐶';
};
getDogPic();
// IIFE
//
//

/*
readFilePro(`${__dirname}/dog.txt`)
  .then((data) => {
    console.log(`Breed: ${data}`);

    return superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
  })
  .then((res) => {
    console.log(res.body.message);
    //
    return writeFilePro('dog-img.txt', res.body.message);
  })
  .then(() => {
    console.log('Random dog image saved to file.');
  })
  .catch((err) => {
    console.log(err.message);
  });
  */
