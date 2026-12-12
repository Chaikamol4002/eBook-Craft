import { mountApp } from './App.js';
import { initBootLoader } from './bootLoader.js';
import { startDriveSync } from './driveSync.js';

initBootLoader();

const root = document.getElementById('root');
if (!root) throw new Error('Could not find the eBook Craft root element');

mountApp(root);
startDriveSync();
