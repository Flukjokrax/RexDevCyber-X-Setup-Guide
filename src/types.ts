export interface Command {
  id: string;
  name: string;
  description: string;
  command: string;
  mockOutput?: string;
  category: 'check' | 'install' | 'firebase' | 'crowdin';
}

export interface ProgressStep {
  id: string;
  title: string;
  description: string;
  detailedText: string[];
  duration: string;
  category: string;
}

export interface TranslationSet {
  brand: string;
  subtitle: string;
  navOverview: string;
  navSteps: string;
  navCommands: string;
  navDeploy: string;
  navTools: string;
  mobileMenu: string;
  badgeText: string;
  heroTitle1: string;
  heroTitleHighlight: string;
  heroDesc: string;
  startBtn: string;
  viewCmdBtn: string;
  envTitle: string;
  devTitle: string;
  locTitle: string;
  depTitle: string;
  stepsTitle: string;
  stepsSubtitle: string;
  progressTitle: string;
  progressDesc: string;
  cmdPlaygroundTitle: string;
  cmdPlaygroundDesc: string;
  runBtn: string;
  copyBtn: string;
  copiedBtn: string;
  terminalHeader: string;
  terminalPlaceholder: string;
  crowdinGuideTitle: string;
  crowdinGuideDesc: string;
  configGeneratorTab: string;
  interactiveFlowTab: string;
  projectNameLabel: string;
  projectApiKeyLabel: string;
  sourceFilesLabel: string;
  generatedYmlTitle: string;
  viewOutput: string;
  deployTitle: string;
  deployDesc: string;
  firebaseTitle: string;
  firebaseDesc: string;
  firebaseGeneratorTitle: string;
  firebaseGeneratorDesc: string;
  firebaseHostingDirLabel: string;
  firebaseSpaLabel: string;
  firebaseProjectLabel: string;
  footerText: string;
  expandHint: string;
  collapseHint: string;
}
