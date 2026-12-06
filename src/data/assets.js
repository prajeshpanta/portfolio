// Bundled files (Vite fingerprints and serves them from /assets/).
// These used to be base64 blobs inside index.html — the CV alone was embedded 4 times.
import profileImage from '../assets/profile.jpg';
import cvFile from '../assets/Prajesh_Panta_CV.pdf';
import certificateFile from '../assets/ThemeGrill_Internship_Certificate.pdf';

export const profileUrl = profileImage;
export const cvUrl = cvFile;
export const cvDownloadName = 'Prajesh_Panta_CV.pdf';
export const certificateUrl = certificateFile;
export const certificateDownloadName = 'ThemeGrill_Internship_Certificate.pdf';
