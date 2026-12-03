const installer = require('./installer/installer');

exports.command = 'install [projects]';
exports.desc = 'Run an npm install process.';
exports.builder = (yargs) => {
  yargs.positional('projects', {
    describe: 'Comma separated list of projects to install.',
    type: 'string',
    default: '',
  });
};

exports.handler = async ({ projects = '', _: args }) => {
  installer('install', { projects, args });
};
