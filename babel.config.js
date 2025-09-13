module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'], // base folder
        alias: {
          Navigation: './Navigation', // 👈 'Navigation' alias maps to project-root/Navigation folder
          Screens: './Screens', // 👈 'Screens' alias maps to project-root/Screens folder
        },
      },
    ],
  ],
};
