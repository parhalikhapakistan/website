// PLP certificates: web app URL of the "PLP Certificates" Apps Script
// (integrations/certificates-apps-script.gs). Used by /certificate/ and verify.html.
window.PLP_CERT_API = 'https://script.google.com/macros/s/AKfycbwwRoVGNvrwRYGUyYduqOH8audX2z9Y17k7yp_M6p40JpSjjmOv8zQ2BXiHOeUoM4VS/exec';

// Mehwish's signature (transparent PNG, source in Brand/Signatures/). Always signs as Founder & CEO.
window.PLP_SIGNATURE = '/assets/img/signature-mehwish.png';

// Other trainers, keyed by the exact name in the Trainer column of the "Programs" tab.
// If a program's trainer is not Mehwish, the certificate shows two signatures:
// the trainer (left) and Mehwish as Founder & CEO (right).
// sig: transparent PNG in /assets/img/ (leave '' to show the name in a script font).
// title: shown under the trainer's name (default 'Lead Trainer').
window.PLP_TRAINERS = {
  // 'Trainer Full Name': { title: 'Lead Trainer', sig: '/assets/img/signature-trainer-slug.png' }
};
