const express = require('express');
const multer = require('multer');
const db = require('../data/database');

// custom storage config for multer storing files
const storageConfig = multer.diskStorage({
  destination: function (req, file, cb) {
    // cb is a callback function
    // we execute this cb parameter value as a function because it will be a function.
    // Multer will give us a function for this third parameter value and to this function, we have to pass two values.
    // Multer expects two values on this function here. The first value is a potential error we might have
    // if something went wrong with generating the destination,in case we have some more complex logic for deriving this destination.
    // I won't have any error, and therefore, you should pass null as a first parameter value to this callback function,
    // which will hand the data back to Multer.The second parameter value then is the destination path
    // where you wanna store your file, and in my case, that's images.
    cb(null, 'images');
  },
  filename: function (req, file, cb) {
    // 2nd option is the file name
    cb(null, Date.now() + '-' + file.originalname);
  },
});

// we set the uploaded file to downloaded in the images folder
const upload = multer({ storage: storageConfig }); // or if you dont want custom storage config you can use { dest: 'folder_name or folder_path'}
const router = express.Router();

router.get('/', async function (req, res) {
  const users = await db.getDb().collection('users').find().toArray();
  res.render('profiles', { users });
});

router.get('/new-user', function (req, res) {
  res.render('new-user');
});

// we can use unlimted middleware functions here ⬇️ to handle some functionalites
router.post('/profiles', upload.single('image'), async function (req, res) {
  // in the above upload.single we are telling multer that a single will be coming and name of the input field is image
  const data = req.body;
  const uploadedImageFile = req.file; // multer automatically stores file in our server
  // use enctype="multipart/form-data" on form definition in html where action is defined
  await db.getDb().collection('users').insertOne({
    name: data.username,
    imagePath: uploadedImageFile.path,
  });
  res.redirect('/');
});

module.exports = router;
