import { Command, ProgressStep, TranslationSet } from './types';

export const translations: Record<'th' | 'en', TranslationSet> = {
  th: {
    brand: 'RexDevCyber X',
    subtitle: 'Setup • Localization • Firebase Deploy',
    navOverview: 'ภาพรวม',
    navSteps: 'ขั้นตอน',
    navCommands: 'คำสั่ง',
    navDeploy: 'Deploy',
    navTools: 'เครื่องมือสร้างตั้งค่า',
    mobileMenu: 'เมนู',
    badgeText: 'คู่มือการตั้งค่าโปรเจ็กต์แบบครบขั้นตอน',
    heroTitle1: 'ตั้งค่า ',
    heroTitleHighlight: 'RexDevCyber X อย่างรวดเร็ว',
    heroDesc: 'หน้านี้สรุปขั้นตอนสำหรับการกำหนดค่าสภาพแวดล้อม, การติดตั้ง dependency, การแปลผ่าน Crowdin และการ deploy ไปยัง Firebase อย่างเป็นระบบและอ่านง่าย พร้อมตัวสร้างการตั้งค่าในอุดมคติสำหรับนักพัฒนา',
    startBtn: 'เริ่มเรียนรู้',
    viewCmdBtn: 'ดูคำสั่งและรันจำลอง',
    envTitle: 'Environment',
    devTitle: 'Development',
    locTitle: 'Localization',
    depTitle: 'Deployment',
    stepsTitle: 'ขั้นตอนเตรียมการวิศวกรรม',
    stepsSubtitle: 'ขยายข้อมูลในแต่ละขั้นตอนด้านล่างสำหรับการอธิบายเชิงลึกแบบโต้ตอบ',
    progressTitle: 'เป้าหมายสถานะความก้าวหน้า',
    progressDesc: 'คุณบรรลุเป้าหมายการตั้งค่าเหล่านี้กี่ขั้นตอนแล้ว? ทำเครื่องหมายเพื่อบันทึกแถบกระบวนการ!',
    cmdPlaygroundTitle: 'เทอร์มินัลจำลองและคำสั่ง',
    cmdPlaygroundDesc: 'รันคำสั่งด้านล่างเพื่อจำลองผลลัพธ์ของระบบจริง (Mock Real Terminal Logs) หรือคัดลอกคำสั่งเพื่อไปใช้งานในสภาพแวดล้อมพัฒนาของคุณ',
    runBtn: 'รันจำลอง',
    copyBtn: 'คัดลอกคำสั่ง',
    copiedBtn: 'คัดลอกแล้ว!',
    terminalHeader: 'RexDevCyber Sim-Terminal v1.0.4',
    terminalPlaceholder: 'คลิกปุ่ม "รันจำลอง" ด้านซ้ายเพื่อวิเคราะห์และแสดงผลผลลัพธ์ของคำสั่งแบบเลื่อนขึ้น...',
    crowdinGuideTitle: 'แนวทางการแปลภาษาและการแปลท้องถิ่น',
    crowdinGuideDesc: 'หากโปรเจ็กต์รองรับหลายภาษา ให้จัดเก็บไฟล์ต้นฉบับไว้ใน Crowdin แล้วบริหารเวอร์ชันภาษาอย่างเป็นระบบเพื่อให้การแปลสอดคล้องกับ UI และการอัปเดตของแดชบอร์ด',
    configGeneratorTab: 'ตัวสร้าง crowdin.yml',
    interactiveFlowTab: 'ขั้นตอน Crowdin',
    projectNameLabel: 'ชื่อโปรเจ็กต์ใน Crowdin (Project Identifier)',
    projectApiKeyLabel: 'ชื่อ API Token / ตัวแปรสภาพแวดล้อม',
    sourceFilesLabel: 'เส้นทางไฟล์ต้นฉบับภาษาหลัก',
    generatedYmlTitle: 'ผลลัพธ์ crowdin.yml ที่สร้างใหม่',
    viewOutput: 'ดูตัวอย่างผลลัพธ์',
    deployTitle: 'Deploy ไปยัง Hosting',
    deployDesc: 'ขั้นตอนการ Deploy ขึ้นระบบ Cloud Hosting ที่เชื่อมต่อกับ Firebase CDN โดยตรง สามารถคัดลอกและนำไปใช้ได้ทันที',
    firebaseTitle: 'Deploy ไปยัง Firebase อย่างปลอดภัย',
    firebaseDesc: 'โปรเจ็กต์ต้นฉบับถูกออกแบบให้ทำงานบน Firebase Hosting ดังนั้นขั้นตอนหลักคือการติดตั้ง Firebase CLI, เข้าสู่ระบบ (login), ปรับแต่งสภาพแวดล้อม (init), คอมไพล์ (build) และนำขึ้นระบบเซิร์ฟเวอร์จริง (deploy)',
    firebaseGeneratorTitle: 'เครื่องมือสร้างตั้งค่า firebase.json',
    firebaseGeneratorDesc: 'ระบุพารามิเตอร์ของโปรเจ็กต์เราเพื่อสร้างไฟล์หน้าตาตั้งค่า Firebase Hosting ที่พร้อมใช้งานร่วมกับการ Deploy',
    firebaseHostingDirLabel: 'โฟลเดอร์สำหรับ Static Web Assets (Public Directory)',
    firebaseSpaLabel: 'กำหนดให้เป็น Single Page Application (Rewrite all to index.html)',
    firebaseProjectLabel: 'เลือก Target Firebase Project ID',
    footerText: 'RexDevCyber X • คู่มือการตั้งค่าและ deploy แบบโต้ตอบด้วย React และ Tailwind CSS',
    expandHint: 'ตรวจรายละเอียด',
    collapseHint: 'พับเก็บข้อมูล'
  },
  en: {
    brand: 'RexDevCyber X',
    subtitle: 'Setup • Localization • Firebase Deploy',
    navOverview: 'Overview',
    navSteps: 'Steps',
    navCommands: 'Commands',
    navDeploy: 'Deploy',
    navTools: 'Config Builders',
    mobileMenu: 'Menu',
    badgeText: 'Comprehensive Project Setup Guide',
    heroTitle1: 'Configure ',
    heroTitleHighlight: 'RexDevCyber X Swiftly',
    heroDesc: 'This page aggregates environments config, dependency installs, Crowdin localizations, and Firebase deploys systematically. Features built-in live interactive generator tools and simulated terminal terminal playground.',
    startBtn: 'Get Started',
    viewCmdBtn: 'View Commands & Simulator',
    envTitle: 'Environment',
    devTitle: 'Development',
    locTitle: 'Localization',
    depTitle: 'Deployment',
    stepsTitle: 'Engineering Sequence Steps',
    stepsSubtitle: 'Expand each step below for in-depth, interactive developer breakdowns.',
    progressTitle: 'Setup Milestones & Progress Tracker',
    progressDesc: 'Which setup tasks have you finished? Check them off to monitor your progress bar!',
    cmdPlaygroundTitle: 'Terminal Simulations & Command Registry',
    cmdPlaygroundDesc: 'Execute instructions to simulate actual machine logs (Simulated Live Terminal Output) or copy code snippets to paste onto your terminal environment.',
    runBtn: 'Simulate',
    copyBtn: 'Copy CLI',
    copiedBtn: 'Copied!',
    terminalHeader: 'RexDevCyber Sim-Terminal v1.0.4',
    terminalPlaceholder: 'Click "Simulate" on any command on the left to output detailed system reactions and terminal outputs here...',
    crowdinGuideTitle: 'Localization & Translation Guidelines',
    crowdinGuideDesc: 'Manage your bilingual resource files in Crowdin with version-lock workflows. Keep local translation assets unified with Dashboard UI releases.',
    configGeneratorTab: 'crowdin.yml Builder',
    interactiveFlowTab: 'Crowdin Flow Steps',
    projectNameLabel: 'Crowdin Project Identifier',
    projectApiKeyLabel: 'API Token Environment Name',
    sourceFilesLabel: 'Source Code File Pattern',
    generatedYmlTitle: 'Generated crowdin.yml Config',
    viewOutput: 'Inspect Configurations',
    deployTitle: 'Publish to Live Hosting',
    deployDesc: 'Steps to release your codebase onto direct high-speed Firebase CDN Hosting without downtime.',
    firebaseTitle: 'Deploy Safely to Firebase Infrastructure',
    firebaseDesc: 'The template is engineered to run on premium Firebase cloud servers. The general steps involve installing dependencies, logging into Google, provisioning services (init), client-side compilation (build), and deploying.',
    firebaseGeneratorTitle: 'firebase.json Configuration Builder',
    firebaseGeneratorDesc: 'Specify project characteristics to assemble perfectly structured Firebase hosting files ready to deploy.',
    firebaseHostingDirLabel: 'Static Assets Build Directory (e.g. dist)',
    firebaseSpaLabel: 'Configure as Single Page App (spa rewrites)',
    firebaseProjectLabel: 'Target Firebase Project Identifier',
    footerText: 'RexDevCyber X • Interactive setup companion with elegant React & Tailwind CSS integration',
    expandHint: 'Inspect details',
    collapseHint: 'Collapse instructions'
  }
};

export const progressSteps: ProgressStep[] = [
  {
    id: 'step-1',
    title: '1. กำหนดค่าสภาพแวดล้อม (Configure Environment)',
    description: 'ติดตั้ง Node.js และระบบจัดการแพ็คเกจ npm เวอร์ชันเสถียรสำหรับการพัฒนาเว็บ',
    duration: '2-3 Mins',
    category: 'Environments',
    detailedText: [
      'ตรวจสอบเวิร์กสเตชันชิ้นงานของคุณว่าได้รับการติดตั้ง Node.js (แนะนำ v18 หรือ v20 LTS ขึ้นไป ซึ่งจะรวม npm มาเรียบร้อย)',
      'การรันคำสั่งตรวจสอบจะช่วยเช็คความถูกต้องและขจัดปัญหาร่วมทางกับระบบคอมไพล์อื่นๆ',
      'หากมีอินเสตนซ์หรือชุด Node.js หลายชิ้น ให้ใช้ nvm (Node Version Manager) เพื่อล็อคใช้เวอร์ชันที่เข้ากัน'
    ]
  },
  {
    id: 'step-2',
    title: '2. ตั้งค่าและเตรียมรันโปรเจ็กต์ (Setup & Run Project)',
    description: 'สกัดแพ็คเกจความเกี่ยวข้องที่มีลงในโปรเจ็กต์แล้วสั่งรัน Dev Server ท้องถิ่น',
    duration: '1-2 Mins',
    category: 'Local Dev',
    detailedText: [
      'รันคำสั่ง npm install: ตัวโปรแกรมจะประเมิน dependency จากไฟล์ package.json เพื่อติดตั้งโมดูลที่ขาดหาย',
      'รันคำสั่ง npm run dev: โค้ด Vite จะดำเนินการจัดสรรสภาพเซิร์ฟเวอร์แบบเบา เพื่อช่วยให้อัปเดตโค้ดแบบร้อนได้อย่างรวดเร็วในพอร์ต 3000',
      'เข้าเยี่ยมชม http://localhost:3000 เพื่อตรวจสอบว่าองค์ประกอบหลักไม่เกิดการขัดข้องทาง runtime'
    ]
  },
  {
    id: 'step-3',
    title: '3. เชื่อมโยงและแปลภาษา (Crowdin Localization)',
    description: 'จัดการแพ็กเกจแปลคู่ภาษา (English - Thai) และรักษารูปแบบเทมเพลตผ่านระบบ Crowdin',
    duration: '5 Mins',
    category: 'Localization',
    detailedText: [
      'ลงชื่อเข้าใช้งานแพลตฟอร์ม Crowdin และรวบรวมไฟล์ JSON ท้องถิ่น สำหรับภาษาต้นทาง (เช่น th.json หรือ en.json) เข้าสู่คลาวด์',
      'ดำเนินการดาวน์โหลด Language package หลังตรวจสอบเสร็จสิ้นเพื่อให้รองรับลักษณะการเปลี่ยนค่า JSON แปลตรงตามรหัส UI',
      'ใช้ไฟล์ crowdin.yml (สามารถสร้างด้วยชุดเครื่องมือของเราด้านล่าง) เพื่ออัปโหลดและดึงภาษาผ่าน CLI ได้ทันที'
    ]
  },
  {
    id: 'step-4',
    title: '4. จัดโปรเจ็กต์ขึ้นคลาวด์ (Deploy to Firebase)',
    description: 'ติดตั้งเครื่องมือสำหรับผู้ดูแล ทำการคอมไพล์โปรเจ็กต์เข้าโครงสร้าง Static แล้วเผยแพร่สู่ Web Hosting',
    duration: '4-5 Mins',
    category: 'Production',
    detailedText: [
      'ติดตั้ง Firebase CLI ในระดับโปรเจ็กต์ เพื่อเข้าสู่ระบบบัญชีพัฒนาของคุณผ่าน Google Auth โปโตคอล',
      'รันการสร้างเป้าผลิตโดย npm run build: วิดเจ็ตจะจัดเรียงรูปภาพ, จาวาสคริปต์, CSS ต่างๆ ให้อยู่ในโฟลเดอร์ผลิตอย่างคุ้มค่าทรัพยากรที่สุด',
      'ยืนยันคำสั่ง firebase deploy เพื่ออัปโหลดเข้าสู่เซิร์ฟเวอร์กระจายระดับโลก พร้อมรายงานลิงก์เสร็จสิ้นของโครงการ'
    ]
  }
];

export const commands: Command[] = [
  {
    id: 'cmd-node',
    name: 'node -v',
    description: 'Check active Node.js version',
    command: 'node -v',
    mockOutput: `v20.12.2\n(Excellent! Node.js is active and correctly linked to system path)`,
    category: 'check'
  },
  {
    id: 'cmd-npm-v',
    name: 'npm -v',
    description: 'Check Node Package Manager version',
    command: 'npm -v',
    mockOutput: `10.5.0\n(NPM system registry verified successfully, ready to handle modules)`,
    category: 'check'
  },
  {
    id: 'cmd-install',
    name: 'npm install',
    description: 'Restore packages and dependencies in node_modules',
    command: 'npm install',
    mockOutput: `added 834 packages, and audited 835 packages in 8.35s\n\n92 packages are looking for funding. Run \`npm fund\` for details\nfound 0 vulnerabilities\n\nSetup completed! All developer libraries are verified.`,
    category: 'install'
  },
  {
    id: 'cmd-dev',
    name: 'npm run dev',
    description: 'Start Hot Dev server using Vite package',
    command: 'npm run dev',
    mockOutput: `> rexdevcyber-setup@1.0.0 dev\n> vite \n\n  VITE v6.2.3  ready in 425 ms\n\n  ➜  Local:   http://localhost:3000/\n  ➜  Network: use --host to expose\n  ➜  press h + enter to show help\n\n[vite] Client connected. Watching for source modifications...`,
    category: 'install'
  },
  {
    id: 'cmd-fb-install',
    name: 'Install Firebase CLI',
    description: 'Global install for Firebase CLI developer package',
    command: 'npm install -g firebase-tools',
    mockOutput: `removed 3 packages, changed 394 packages, and audited 402 packages in 12.14s\n\n🚀 firebase-tools successfully installed globally.\nCheck tool version using: firebase --version`,
    category: 'firebase'
  },
  {
    id: 'cmd-fb-login',
    name: 'firebase login',
    description: 'Sign in to Google account hosting the project',
    command: 'firebase login',
    mockOutput: `Ready to login through default browser...\nWaiting for external authentication response...\n\n✔ Success! Logged in as developer@rexdevcyber.co`,
    category: 'firebase'
  },
  {
    id: 'cmd-fb-init',
    name: 'firebase init',
    description: 'Initialize hosting parameters config',
    command: 'firebase init',
    mockOutput: `=== Hosting Setup\n\n? What do you want to use as your public directory? dist\n? Configure as a single-page app (rewrite all urls to /index.html)? Yes\n? Set up automatic builds and deploys with GitHub? No\n\n✔  Firebase initialization complete! Created firebase.json and .firebaserc`,
    category: 'firebase'
  },
  {
    id: 'cmd-build',
    name: 'npm run build',
    description: 'Compile static client files into minify target',
    command: 'npm run build',
    mockOutput: `> rexdevcyber-setup@1.0.0 build\n> vite build\n\nvite v6.2.3 building for production...\n✓ 43 files transformed.\ndist/index.html                  1.24 kB │ gzip:  0.42 kB\ndist/assets/index-D871a2B.css   18.42 kB │ gzip:  5.10 kB\ndist/assets/index-H892f3C.js   214.12 kB │ gzip: 74.52 kB\n✓ built in 1.45s. Compilations complete!`,
    category: 'firebase'
  },
  {
    id: 'cmd-fb-deploy',
    name: 'firebase deploy',
    description: 'Publish compiled code up to secure global CDN',
    command: 'firebase deploy',
    mockOutput: `=== Deploying to 'rexdevcyber-prod-9a'...\n\ni  deploying hosting\n✔  hosting[rexdevcyber-prod-9a]: file upload complete\n✔  hosting[rexdevcyber-prod-9a]: released successfully\n\n✔  Deploy complete!\n\nHosting URL: https://rexdevcyber-prod-9a.web.app\n(All cloud files online. Global CDN distributed!)`,
    category: 'firebase'
  }
];
