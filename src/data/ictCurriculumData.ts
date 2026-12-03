import { ExamBlueprint, WeeklyLessonNote } from '@/types/tia';

export const ICT_EXAM_BLUEPRINTS: ExamBlueprint[] = [
  {
    id: 'EXAM-Y4-ICT',
    yearGroup: 4,
    subjectId: 'SUB-ICT',
    term: 'FIRST TERM EXAMINATION — 2026/2027 ACADEMIC SESSION',
    title: 'Year 4 I.C.T',
    totalMarks: 60,
    questions: [
      { id: 'Y4-ICT-O1', number: 1, type: 'objective', topic: 'The Computer', maxMarks: 1, prompt: 'What is an electronic device that accepts data, processes it, and gives out information?', options: [{ id: 'A', text: 'Keyboard' }, { id: 'B', text: 'Computer' }, { id: 'C', text: 'Scanner' }, { id: 'D', text: 'Monitor' }], correctOptionId: 'B', commonDistractorId: 'D' },
      { id: 'Y4-ICT-O2', number: 2, type: 'objective', topic: 'The Computer', maxMarks: 1, prompt: 'Raw facts entered into a computer are called __________.', options: [{ id: 'A', text: 'programs' }, { id: 'B', text: 'information' }, { id: 'C', text: 'data' }, { id: 'D', text: 'hardware' }], correctOptionId: 'C', commonDistractorId: 'B' },
      { id: 'Y4-ICT-O3', number: 3, type: 'objective', topic: 'The Computer', maxMarks: 1, prompt: 'The processed result given out by a computer is known as __________.', options: [{ id: 'A', text: 'information' }, { id: 'B', text: 'input' }, { id: 'C', text: 'data' }, { id: 'D', text: 'memory' }], correctOptionId: 'A', commonDistractorId: 'C' },
      { id: 'Y4-ICT-O4', number: 4, type: 'objective', topic: 'The Computer', maxMarks: 1, prompt: 'A set of instructions that tells a computer what to do is called a __________.', options: [{ id: 'A', text: 'casing' }, { id: 'B', text: 'program' }, { id: 'C', text: 'port' }, { id: 'D', text: 'battery' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y4-ICT-O5', number: 5, type: 'objective', topic: 'Characteristics of a Computer', maxMarks: 1, prompt: 'Which characteristic of a computer means it can solve complex problems very fast?', options: [{ id: 'A', text: 'Diligence' }, { id: 'B', text: 'Versatility' }, { id: 'C', text: 'Speed' }, { id: 'D', text: 'Accuracy' }], correctOptionId: 'C', commonDistractorId: 'D' },
      { id: 'Y4-ICT-O6', number: 6, type: 'objective', topic: 'Characteristics of a Computer', maxMarks: 1, prompt: 'A computer gives correct results based on the instructions given to it. This characteristic is called __________.', options: [{ id: 'A', text: 'accuracy' }, { id: 'B', text: 'speed' }, { id: 'C', text: 'storage capacity' }, { id: 'D', text: 'entertainment' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y4-ICT-O7', number: 7, type: 'objective', topic: 'Characteristics of a Computer', maxMarks: 1, prompt: 'Which characteristic allows a computer to work for a long time without getting tired?', options: [{ id: 'A', text: 'Versatility' }, { id: 'B', text: 'Diligence' }, { id: 'C', text: 'Transport' }, { id: 'D', text: 'Marketing' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O8', number: 8, type: 'objective', topic: 'Characteristics of a Computer', maxMarks: 1, prompt: 'A computer can perform different types of work at the same time. This means it has __________.', options: [{ id: 'A', text: 'speed' }, { id: 'B', text: 'accuracy' }, { id: 'C', text: 'versatility' }, { id: 'D', text: 'diligence' }], correctOptionId: 'C', commonDistractorId: 'D' },
      { id: 'Y4-ICT-O9', number: 9, type: 'objective', topic: 'Characteristics of a Computer', maxMarks: 1, prompt: 'Which characteristic enables a computer to keep large files that would take up a lot of space?', options: [{ id: 'A', text: 'Storage capacity' }, { id: 'B', text: 'Diligence' }, { id: 'C', text: 'Speed' }, { id: 'D', text: 'Accuracy' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y4-ICT-O10', number: 10, type: 'objective', topic: 'Advantages & Disadvantages', maxMarks: 1, prompt: 'Which of the following is an advantage of using a computer?', options: [{ id: 'A', text: 'Saves time' }, { id: 'B', text: 'Computer viruses' }, { id: 'C', text: 'Eye strain' }, { id: 'D', text: 'Electronic waste' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y4-ICT-O11', number: 11, type: 'objective', topic: 'Advantages & Disadvantages', maxMarks: 1, prompt: 'Computers help people complete more work in less time because they __________.', options: [{ id: 'A', text: 'cause unemployment' }, { id: 'B', text: 'increase productivity' }, { id: 'C', text: 'violate privacy' }, { id: 'D', text: 'waste time' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O12', number: 12, type: 'objective', topic: 'Advantages & Disadvantages', maxMarks: 1, prompt: 'Which advantage of computers makes sharing messages and files with others easier?', options: [{ id: 'A', text: 'Reliability' }, { id: 'B', text: 'Communication' }, { id: 'C', text: 'Quality' }, { id: 'D', text: 'Versatility' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O13', number: 13, type: 'objective', topic: 'Computer Hardware', maxMarks: 1, prompt: 'What do we call all the physical parts of a computer that can be seen and touched?', options: [{ id: 'A', text: 'Software' }, { id: 'B', text: 'Peopleware' }, { id: 'C', text: 'Hardware' }, { id: 'D', text: 'Programs' }], correctOptionId: 'C', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O14', number: 14, type: 'objective', topic: 'Hardware Components', maxMarks: 1, prompt: 'Which of these is an input device used for typing text into the computer?', options: [{ id: 'A', text: 'Monitor' }, { id: 'B', text: 'Printer' }, { id: 'C', text: 'Keyboard' }, { id: 'D', text: 'Speaker' }], correctOptionId: 'C', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O15', number: 15, type: 'objective', topic: 'Hardware Components', maxMarks: 1, prompt: 'Which input device is used to capture your voice or sound into the computer?', options: [{ id: 'A', text: 'Microphone' }, { id: 'B', text: 'Projector' }, { id: 'C', text: 'Headphones' }, { id: 'D', text: 'Mouse' }], correctOptionId: 'A', commonDistractorId: 'C' },
      { id: 'Y4-ICT-O16', number: 16, type: 'objective', topic: 'Hardware Components', maxMarks: 1, prompt: 'Which input device is mostly used for playing computer games?', options: [{ id: 'A', text: 'Scanner' }, { id: 'B', text: 'Joystick' }, { id: 'C', text: 'Printer' }, { id: 'D', text: 'Monitor' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O17', number: 17, type: 'objective', topic: 'Hardware Components', maxMarks: 1, prompt: 'Which device copies pictures or documents on paper into the computer?', options: [{ id: 'A', text: 'Speaker' }, { id: 'B', text: 'Scanner' }, { id: 'C', text: 'Projector' }, { id: 'D', text: 'Headphones' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y4-ICT-O18', number: 18, type: 'objective', topic: 'Hardware Components', maxMarks: 1, prompt: 'Which output device displays pictures and text on a screen?', options: [{ id: 'A', text: 'Mouse' }, { id: 'B', text: 'Keyboard' }, { id: 'C', text: 'Monitor' }, { id: 'D', text: 'Webcam' }], correctOptionId: 'C', commonDistractorId: 'D' },
      { id: 'Y4-ICT-O19', number: 19, type: 'objective', topic: 'Hardware Components', maxMarks: 1, prompt: 'Which output device produces information from the computer onto paper?', options: [{ id: 'A', text: 'Printer' }, { id: 'B', text: 'Scanner' }, { id: 'C', text: 'Joystick' }, { id: 'D', text: 'Microphone' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y4-ICT-O20', number: 20, type: 'objective', topic: 'Hardware Components', maxMarks: 1, prompt: 'Which output device is used to display computer images onto a large screen or wall?', options: [{ id: 'A', text: 'Webcam' }, { id: 'B', text: 'Projector' }, { id: 'C', text: 'Keyboard' }, { id: 'D', text: 'Mouse' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O21', number: 21, type: 'objective', topic: 'Hardware Components', maxMarks: 1, prompt: 'Which hardware device processes all the data entered into the computer?', options: [{ id: 'A', text: 'Central Processing Unit' }, { id: 'B', text: 'Power Supply Unit' }, { id: 'C', text: 'Drive Bay' }, { id: 'D', text: 'Cooling Fan' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y4-ICT-O22', number: 22, type: 'objective', topic: 'Computer Software', maxMarks: 1, prompt: 'Unlike hardware, computer software cannot be __________.', options: [{ id: 'A', text: 'installed' }, { id: 'B', text: 'used' }, { id: 'C', text: 'seen or touched' }, { id: 'D', text: 'saved' }], correctOptionId: 'C', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O23', number: 23, type: 'objective', topic: 'Computer Software', maxMarks: 1, prompt: 'What are the two main types of computer software?', options: [{ id: 'A', text: 'Input and Output software' }, { id: 'B', text: 'System and Application software' }, { id: 'C', text: 'Internal and External software' }, { id: 'D', text: 'Professional and End user software' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O24', number: 24, type: 'objective', topic: 'Computer Software', maxMarks: 1, prompt: 'Which type of software controls and manages the overall operations of a computer?', options: [{ id: 'A', text: 'Application software' }, { id: 'B', text: 'System software' }, { id: 'C', text: 'Peopleware' }, { id: 'D', text: 'Hardware' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O25', number: 25, type: 'objective', topic: 'Computer Software', maxMarks: 1, prompt: 'Which of the following is an example of an Operating System?', options: [{ id: 'A', text: 'Microsoft Word' }, { id: 'B', text: 'Calculator' }, { id: 'C', text: 'Microsoft Windows' }, { id: 'D', text: 'Microsoft Paint' }], correctOptionId: 'C', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O26', number: 26, type: 'objective', topic: 'Computer Software', maxMarks: 1, prompt: 'Programs designed to help users perform specific tasks are called __________.', options: [{ id: 'A', text: 'application software' }, { id: 'B', text: 'system software' }, { id: 'C', text: 'operating systems' }, { id: 'D', text: 'peopleware' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y4-ICT-O27', number: 27, type: 'objective', topic: 'Computer Software', maxMarks: 1, prompt: 'Which of these is an example of application software?', options: [{ id: 'A', text: 'Android' }, { id: 'B', text: 'Linux' }, { id: 'C', text: 'iOS' }, { id: 'D', text: 'Microsoft Word' }], correctOptionId: 'D', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O28', number: 28, type: 'objective', topic: 'Peopleware', maxMarks: 1, prompt: 'What do we call the people who use, develop, operate, or maintain computer systems?', options: [{ id: 'A', text: 'Software' }, { id: 'B', text: 'Hardware' }, { id: 'C', text: 'Peopleware' }, { id: 'D', text: 'Programs' }], correctOptionId: 'C', commonDistractorId: 'B' },
      { id: 'Y4-ICT-O29', number: 29, type: 'objective', topic: 'Peopleware', maxMarks: 1, prompt: 'People who have specialised knowledge and training in computers are called __________.', options: [{ id: 'A', text: 'computer end users' }, { id: 'B', text: 'computer professionals' }, { id: 'C', text: 'operating systems' }, { id: 'D', text: 'applications' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O30', number: 30, type: 'objective', topic: 'Peopleware', maxMarks: 1, prompt: 'Which of the following is a computer professional?', options: [{ id: 'A', text: 'Teacher' }, { id: 'B', text: 'Doctor' }, { id: 'C', text: 'Programmer' }, { id: 'D', text: 'Lawyer' }], correctOptionId: 'C', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O31', number: 31, type: 'objective', topic: 'Peopleware', maxMarks: 1, prompt: 'People who use computers to carry out their daily activities are called __________.', options: [{ id: 'A', text: 'computer end users' }, { id: 'B', text: 'software engineers' }, { id: 'C', text: 'system analysts' }, { id: 'D', text: 'computer engineers' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y4-ICT-O32', number: 32, type: 'objective', topic: 'Peopleware', maxMarks: 1, prompt: 'Which of the following is a computer end user?', options: [{ id: 'A', text: 'Software Developer' }, { id: 'B', text: 'System Analyst' }, { id: 'C', text: 'Accountant' }, { id: 'D', text: 'Programmer' }], correctOptionId: 'C', commonDistractorId: 'D' },
      { id: 'Y4-ICT-O33', number: 33, type: 'objective', topic: 'Microsoft Paint', maxMarks: 1, prompt: 'Which part of the Microsoft Paint environment contains tools used for drawing and editing?', options: [{ id: 'A', text: 'Colour Box' }, { id: 'B', text: 'Toolbox' }, { id: 'C', text: 'Work Area' }, { id: 'D', text: 'Options' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y4-ICT-O34', number: 34, type: 'objective', topic: 'Microsoft Paint', maxMarks: 1, prompt: 'What is the space in Microsoft Paint where drawings and pictures are created or edited called?', options: [{ id: 'A', text: 'Toolbox' }, { id: 'B', text: 'Colour Box' }, { id: 'C', text: 'Work Area' }, { id: 'D', text: 'Options' }], correctOptionId: 'C', commonDistractorId: 'B' },
      { id: 'Y4-ICT-O35', number: 35, type: 'objective', topic: 'System Unit', maxMarks: 1, prompt: 'What is another name for the system unit?', options: [{ id: 'A', text: 'Computer case' }, { id: 'B', text: 'Motherboard' }, { id: 'C', text: 'Processor' }, { id: 'D', text: 'Drive bay' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y4-ICT-O36', number: 36, type: 'objective', topic: 'System Unit (External)', maxMarks: 1, prompt: 'Which button on the system unit is pressed to turn the computer on?', options: [{ id: 'A', text: 'Reset button' }, { id: 'B', text: 'Power button' }, { id: 'C', text: 'Ports' }, { id: 'D', text: 'Drive bay' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O37', number: 37, type: 'objective', topic: 'System Unit (External)', maxMarks: 1, prompt: 'Which button on the system unit is used to restart the computer?', options: [{ id: 'A', text: 'Power button' }, { id: 'B', text: 'Reset button' }, { id: 'C', text: 'CMOS battery' }, { id: 'D', text: 'LAN card' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y4-ICT-O38', number: 38, type: 'objective', topic: 'System Unit (Internal)', maxMarks: 1, prompt: 'What is the main circuit board inside the system unit that connects components together?', options: [{ id: 'A', text: 'Cooling fan' }, { id: 'B', text: 'Motherboard' }, { id: 'C', text: 'Power Supply Unit' }, { id: 'D', text: 'Hard Disk Drive' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y4-ICT-O39', number: 39, type: 'objective', topic: 'System Unit (Internal)', maxMarks: 1, prompt: 'Which internal component removes heat and prevents the computer from overheating?', options: [{ id: 'A', text: 'Cooling fan' }, { id: 'B', text: 'LAN card' }, { id: 'C', text: 'CMOS battery' }, { id: 'D', text: 'Processor' }], correctOptionId: 'A', commonDistractorId: 'D' },
      { id: 'Y4-ICT-O40', number: 40, type: 'objective', topic: 'System Unit (Internal)', maxMarks: 1, prompt: 'Which internal component supplies electrical power to the parts inside the system unit?', options: [{ id: 'A', text: 'Power Supply Unit' }, { id: 'B', text: 'CMOS battery' }, { id: 'C', text: 'Motherboard' }, { id: 'D', text: 'LAN card' }], correctOptionId: 'A', commonDistractorId: 'B' },
      {
        id: 'Y4-ICT-T1',
        number: 1,
        type: 'theory',
        topic: 'Uses & Disadvantages of Computers',
        maxMarks: 5,
        prompt: '(a) Mention three (3) uses of a computer. [3 marks]\n(b) Mention two (2) disadvantages of a computer. [2 marks]',
        markingGuide: '(a) [3 marks]: Award 1 mark each for any three (3) valid uses: Business (marketing/planning/keeping records), Schools (teaching/learning/preparing lessons/keeping records), Airports (flight scheduling/monitoring air traffic), Hospitals (keeping patients\' records/monitoring patients), Supermarkets (recording sales/managing stock), Railway Stations, Banks, Transport, Marketing, Entertainment, Defence. (b) [2 marks]: Award 1 mark each for any two (2) valid disadvantages: Computer crimes, Unemployment, Wastage of time, Computer viruses, Privacy violation, Health risks (eye strain / poor posture), Environmental impact (electronic waste).',
      },
      {
        id: 'Y4-ICT-T2',
        number: 2,
        type: 'theory',
        topic: 'Storage Devices & Computer Hardware',
        maxMarks: 5,
        prompt: '(a) Mention three (3) examples of storage devices. [3 marks]\n(b) Mention two (2) computer hardware components. [2 marks]',
        markingGuide: '(a) [3 marks]: Award 1 mark each for any three (3) valid examples: Hard Disk Drive, CD/DVD, Flash Drive, Memory Card. (b) [2 marks]: Award 1 mark each for any two (2) hardware component groups (Input Devices, Output Devices, Processing Devices, Storage Devices) OR any two (2) physical hardware devices (e.g., Monitor, Keyboard, Mouse, Speakers, System Unit, Scanner, Flash Drive).',
      },
      {
        id: 'Y4-ICT-T3',
        number: 3,
        type: 'theory',
        topic: 'Microsoft Paint Environment',
        maxMarks: 5,
        prompt: '(a) Mention three (3) parts of the Microsoft Paint environment. [3 marks]\n(b) Define Microsoft Paint. [2 marks]',
        markingGuide: '(a) [3 marks]: Award 1 mark each for any three (3) valid parts: Work Area, Toolbox, Colour Box, Options. (b) [2 marks]: Microsoft Paint is a computer program used to create, edit, and colour pictures and drawings.',
      },
      {
        id: 'Y4-ICT-T4',
        number: 4,
        type: 'theory',
        topic: 'System Unit Features',
        maxMarks: 5,
        prompt: '(a) Mention three (3) internal features of the system unit. [3 marks]\n(b) Mention two (2) external features of the system unit. [2 marks]',
        markingGuide: '(a) [3 marks]: Award 1 mark each for any three (3) internal features: Motherboard, Hard Disk Drive, Cooling Fan, CMOS Battery, Power Supply Unit, LAN Card, Processor (CPU). (b) [2 marks]: Award 1 mark each for any two (2) external features: Power Button, Reset Button, Ports, Drive Bays.',
      },
    ],
  },
  {
    id: 'EXAM-Y5-ICT',
    yearGroup: 5,
    subjectId: 'SUB-ICT',
    term: 'FIRST TERM EXAMINATION — 2026/2027 ACADEMIC SESSION',
    title: 'Year 5 I.C.T',
    totalMarks: 60,
    questions: [
      { id: 'Y5-ICT-O1', number: 1, type: 'objective', topic: 'Computer System', maxMarks: 1, prompt: 'A system of interconnected components that work together to process data into information is a __________.', options: [{ id: 'A', text: 'computer system' }, { id: 'B', text: 'utility software' }, { id: 'C', text: 'vacuum tube' }, { id: 'D', text: 'compiler' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y5-ICT-O2', number: 2, type: 'objective', topic: 'Computer System', maxMarks: 1, prompt: 'Which main part of a computer contains the CPU, motherboard, memory chips, and power supply unit?', options: [{ id: 'A', text: 'System unit' }, { id: 'B', text: 'Monitor' }, { id: 'C', text: 'Printer' }, { id: 'D', text: 'Scanner' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y5-ICT-O3', number: 3, type: 'objective', topic: 'Computer Peripherals', maxMarks: 1, prompt: 'Devices connected to a computer system to help input, output, or store data are called __________.', options: [{ id: 'A', text: 'translators' }, { id: 'B', text: 'peripherals' }, { id: 'C', text: 'transistors' }, { id: 'D', text: 'assemblers' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y5-ICT-O4', number: 4, type: 'objective', topic: 'Computer Peripherals', maxMarks: 1, prompt: 'Which of the following is an example of a computer peripheral?', options: [{ id: 'A', text: 'Keyboard' }, { id: 'B', text: 'Compiler' }, { id: 'C', text: 'Interpreter' }, { id: 'D', text: 'Policymaker' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y5-ICT-O5', number: 5, type: 'objective', topic: 'Components of Computer System', maxMarks: 1, prompt: 'What are the two major components of a complete working computer system?', options: [{ id: 'A', text: 'Analogue and Digital' }, { id: 'B', text: 'Hardware and Software' }, { id: 'C', text: 'Input and Output' }, { id: 'D', text: 'Compiler and Assembler' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y5-ICT-O6', number: 6, type: 'objective', topic: 'Components of Computer System', maxMarks: 1, prompt: 'The physical part of a computer that can be seen and touched is called __________.', options: [{ id: 'A', text: 'software' }, { id: 'B', text: 'hardware' }, { id: 'C', text: 'memory' }, { id: 'D', text: 'data' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O7', number: 7, type: 'objective', topic: 'Major Functions of a Computer', maxMarks: 1, prompt: 'How many major functions does a computer perform?', options: [{ id: 'A', text: 'Three' }, { id: 'B', text: 'Four' }, { id: 'C', text: 'Five' }, { id: 'D', text: 'Two' }], correctOptionId: 'C', commonDistractorId: 'B' },
      { id: 'Y5-ICT-O8', number: 8, type: 'objective', topic: 'Major Functions of a Computer', maxMarks: 1, prompt: 'Which function of a computer communicates processed results as information?', options: [{ id: 'A', text: 'Input' }, { id: 'B', text: 'Output' }, { id: 'C', text: 'Storage' }, { id: 'D', text: 'Control' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O9', number: 9, type: 'objective', topic: 'CPU Components', maxMarks: 1, prompt: 'Which part of the CPU retrieves and interprets instructions and controls computer operations?', options: [{ id: 'A', text: 'Arithmetic Logic Unit' }, { id: 'B', text: 'Control Unit' }, { id: 'C', text: 'Power Supply Unit' }, { id: 'D', text: 'Disk Drive' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O10', number: 10, type: 'objective', topic: 'CPU Components', maxMarks: 1, prompt: 'Which part of the CPU performs arithmetic calculations and logical comparisons?', options: [{ id: 'A', text: 'Control Unit' }, { id: 'B', text: 'Arithmetic Logic Unit' }, { id: 'C', text: 'System Unit' }, { id: 'D', text: 'Storage Unit' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O11', number: 11, type: 'objective', topic: 'Main Memory (ROM & RAM)', maxMarks: 1, prompt: 'Which type of main memory contains instructions needed to start the computer and keeps its contents when switched off?', options: [{ id: 'A', text: 'Random Access Memory' }, { id: 'B', text: 'Read-Only Memory' }, { id: 'C', text: 'Utility software' }, { id: 'D', text: 'Antivirus software' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O12', number: 12, type: 'objective', topic: 'Main Memory (ROM & RAM)', maxMarks: 1, prompt: 'Which memory temporarily stores data currently in use and loses its contents when the computer is switched off?', options: [{ id: 'A', text: 'Read-Only Memory' }, { id: 'B', text: 'Random Access Memory' }, { id: 'C', text: 'Hard drive' }, { id: 'D', text: 'Flash drive' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O13', number: 13, type: 'objective', topic: 'System Software', maxMarks: 1, prompt: 'Software that controls and manages the operations of a computer system is called __________.', options: [{ id: 'A', text: 'system software' }, { id: 'B', text: 'hardware' }, { id: 'C', text: 'peripheral' }, { id: 'D', text: 'vacuum tube' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y5-ICT-O14', number: 14, type: 'objective', topic: 'System Software', maxMarks: 1, prompt: 'Which of the following is an example of an operating system?', options: [{ id: 'A', text: 'Antivirus software' }, { id: 'B', text: 'Microsoft Windows' }, { id: 'C', text: 'Compiler' }, { id: 'D', text: 'Assembler' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O15', number: 15, type: 'objective', topic: 'Utility Software', maxMarks: 1, prompt: 'Software that helps to maintain, protect, and manage a computer system is called __________.', options: [{ id: 'A', text: 'utility software' }, { id: 'B', text: 'translator' }, { id: 'C', text: 'hardware' }, { id: 'D', text: 'firmware' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y5-ICT-O16', number: 16, type: 'objective', topic: 'Utility Software', maxMarks: 1, prompt: 'Which of the following is an example of utility software?', options: [{ id: 'A', text: 'Linux' }, { id: 'B', text: 'UNIX' }, { id: 'C', text: 'Antivirus software' }, { id: 'D', text: 'Interpreter' }], correctOptionId: 'C', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O17', number: 17, type: 'objective', topic: 'Translators', maxMarks: 1, prompt: 'Software that converts programs written in programming languages into a form the computer understands is a __________.', options: [{ id: 'A', text: 'translator' }, { id: 'B', text: 'peripheral' }, { id: 'C', text: 'backup' }, { id: 'D', text: 'transistor' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y5-ICT-O18', number: 18, type: 'objective', topic: 'Translators', maxMarks: 1, prompt: 'Which of the following is a type of translator?', options: [{ id: 'A', text: 'Compiler' }, { id: 'B', text: 'Antivirus' }, { id: 'C', text: 'Backup' }, { id: 'D', text: 'Linux' }], correctOptionId: 'A', commonDistractorId: 'D' },
      { id: 'Y5-ICT-O19', number: 19, type: 'objective', topic: 'Computer Users', maxMarks: 1, prompt: 'What do we call a person who uses a computer to perform tasks?', options: [{ id: 'A', text: 'Computer user' }, { id: 'B', text: 'Operating system' }, { id: 'C', text: 'Hardware' }, { id: 'D', text: 'Translator' }], correctOptionId: 'A', commonDistractorId: 'C' },
      { id: 'Y5-ICT-O20', number: 20, type: 'objective', topic: 'Computer Users', maxMarks: 1, prompt: 'Which type of computer programmer installs, customizes, and maintains the operating system?', options: [{ id: 'A', text: 'Application programmer' }, { id: 'B', text: 'System programmer' }, { id: 'C', text: 'Computer operator' }, { id: 'D', text: 'Policymaker' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O21', number: 21, type: 'objective', topic: 'Computer Users', maxMarks: 1, prompt: 'Which type of computer programmer designs and tests program logic and codes programs?', options: [{ id: 'A', text: 'System programmer' }, { id: 'B', text: 'Application programmer' }, { id: 'C', text: 'Computer operator' }, { id: 'D', text: 'Policymaker' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O22', number: 22, type: 'objective', topic: 'Classification by Type', maxMarks: 1, prompt: 'Computers can be classified by type into analogue, digital, and __________ computers.', options: [{ id: 'A', text: 'hybrid' }, { id: 'B', text: 'binary' }, { id: 'C', text: 'continuous' }, { id: 'D', text: 'natural' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y5-ICT-O23', number: 23, type: 'objective', topic: 'Classification by Type', maxMarks: 1, prompt: 'Which type of computer processes continuous data such as temperature, speed, and pressure?', options: [{ id: 'A', text: 'Digital computer' }, { id: 'B', text: 'Analogue computer' }, { id: 'C', text: 'Hybrid computer' }, { id: 'D', text: 'Translator' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O24', number: 24, type: 'objective', topic: 'Classification by Type', maxMarks: 1, prompt: 'Which of the following is an example of an analogue computer?', options: [{ id: 'A', text: 'Smartphone' }, { id: 'B', text: 'Analogue thermometer' }, { id: 'C', text: 'Petrol pump' }, { id: 'D', text: 'Compiler' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y5-ICT-O25', number: 25, type: 'objective', topic: 'Classification by Type', maxMarks: 1, prompt: 'A digital computer represents data using binary digits, which are __________.', options: [{ id: 'A', text: '0 and 1' }, { id: 'B', text: '1 and 2' }, { id: 'C', text: '2 and 3' }, { id: 'D', text: '0 and 9' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y5-ICT-O26', number: 26, type: 'objective', topic: 'Classification by Type', maxMarks: 1, prompt: 'Which type of computer combines the features of both analogue and digital computers?', options: [{ id: 'A', text: 'Digital computer' }, { id: 'B', text: 'Analogue computer' }, { id: 'C', text: 'Hybrid computer' }, { id: 'D', text: 'System unit' }], correctOptionId: 'C', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O27', number: 27, type: 'objective', topic: 'Classification by Type', maxMarks: 1, prompt: 'Which of the following is an example of a hybrid computer?', options: [{ id: 'A', text: 'Petrol pump system' }, { id: 'B', text: 'Analogue thermometer' }, { id: 'C', text: 'Speedometer' }, { id: 'D', text: 'Vacuum tube' }], correctOptionId: 'A', commonDistractorId: 'C' },
      { id: 'Y5-ICT-O28', number: 28, type: 'objective', topic: 'Classification by Size', maxMarks: 1, prompt: 'Which large computer processes huge amounts of data and supports many users in banks and large organisations?', options: [{ id: 'A', text: 'Microcomputer' }, { id: 'B', text: 'Mainframe computer' }, { id: 'C', text: 'Minicomputer' }, { id: 'D', text: 'Digital clock' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y5-ICT-O29', number: 29, type: 'objective', topic: 'Computer Generations (1st–3rd)', maxMarks: 1, prompt: 'What is the major technology used in first-generation computers (1940–1956)?', options: [{ id: 'A', text: 'Transistors' }, { id: 'B', text: 'Vacuum tubes' }, { id: 'C', text: 'Integrated Circuits' }, { id: 'D', text: 'Microprocessors' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O30', number: 30, type: 'objective', topic: 'Computer Generations (1st–3rd)', maxMarks: 1, prompt: 'Which of the following is an example of a first-generation computer?', options: [{ id: 'A', text: 'IBM 1401' }, { id: 'B', text: 'ENIAC' }, { id: 'C', text: 'IBM System/360' }, { id: 'D', text: 'IBM PC' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O31', number: 31, type: 'objective', topic: 'Computer Generations (1st–3rd)', maxMarks: 1, prompt: 'Second-generation computers (1956–1963) replaced vacuum tubes with __________.', options: [{ id: 'A', text: 'transistors' }, { id: 'B', text: 'Integrated Circuits' }, { id: 'C', text: 'microprocessors' }, { id: 'D', text: 'Artificial Intelligence' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y5-ICT-O32', number: 32, type: 'objective', topic: 'Computer Generations (1st–3rd)', maxMarks: 1, prompt: 'Which of the following is an example of a second-generation computer?', options: [{ id: 'A', text: 'ENIAC' }, { id: 'B', text: 'IBM 1401' }, { id: 'C', text: 'IBM System/360' }, { id: 'D', text: 'Fugaku' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y5-ICT-O33', number: 33, type: 'objective', topic: 'Computer Generations (1st–3rd)', maxMarks: 1, prompt: 'Third-generation computers (1965–1971) were built using __________.', options: [{ id: 'A', text: 'vacuum tubes' }, { id: 'B', text: 'transistors' }, { id: 'C', text: 'Integrated Circuits' }, { id: 'D', text: 'voice assistants' }], correctOptionId: 'C', commonDistractorId: 'B' },
      { id: 'Y5-ICT-O34', number: 34, type: 'objective', topic: 'Computer Generations (1st–3rd)', maxMarks: 1, prompt: 'Which of the following is an example of a third-generation computer?', options: [{ id: 'A', text: 'ENIAC' }, { id: 'B', text: 'IBM 1401' }, { id: 'C', text: 'IBM System/360' }, { id: 'D', text: 'PDP-11' }], correctOptionId: 'C', commonDistractorId: 'B' },
      { id: 'Y5-ICT-O35', number: 35, type: 'objective', topic: 'Fourth-Generation Computers', maxMarks: 1, prompt: 'Fourth-generation computers (1971–1980) used microprocessors and __________ technology.', options: [{ id: 'A', text: 'VLSI' }, { id: 'B', text: 'vacuum tube' }, { id: 'C', text: 'transistor' }, { id: 'D', text: 'assembler' }], correctOptionId: 'A', commonDistractorId: 'C' },
      { id: 'Y5-ICT-O36', number: 36, type: 'objective', topic: 'Fourth-Generation Computers', maxMarks: 1, prompt: 'Which of the following is an example of a fourth-generation computer?', options: [{ id: 'A', text: 'ENIAC' }, { id: 'B', text: 'IBM 1401' }, { id: 'C', text: 'IBM PC' }, { id: 'D', text: 'IBM System/360' }], correctOptionId: 'C', commonDistractorId: 'D' },
      { id: 'Y5-ICT-O37', number: 37, type: 'objective', topic: 'Fifth-Generation Computers', maxMarks: 1, prompt: 'Fifth-generation computers (1982–Date) are based on advanced technologies such as __________.', options: [{ id: 'A', text: 'vacuum tubes' }, { id: 'B', text: 'Artificial Intelligence' }, { id: 'C', text: 'transistors' }, { id: 'D', text: 'assemblers' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y5-ICT-O38', number: 38, type: 'objective', topic: 'Classification by Purpose', maxMarks: 1, prompt: 'Computers are classified by purpose into general-purpose and __________ computers.', options: [{ id: 'A', text: 'special-purpose' }, { id: 'B', text: 'analogue' }, { id: 'C', text: 'hybrid' }, { id: 'D', text: 'fifth-generation' }], correctOptionId: 'A', commonDistractorId: 'C' },
      { id: 'Y5-ICT-O39', number: 39, type: 'objective', topic: 'Classification by Purpose', maxMarks: 1, prompt: 'Computers designed to perform a single particular task are called __________ computers.', options: [{ id: 'A', text: 'general-purpose' }, { id: 'B', text: 'special-purpose' }, { id: 'C', text: 'hybrid' }, { id: 'D', text: 'analogue' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y5-ICT-O40', number: 40, type: 'objective', topic: 'Classification by Purpose', maxMarks: 1, prompt: 'Which of the following is an example of a special-purpose computer?', options: [{ id: 'A', text: 'ATM machine' }, { id: 'B', text: 'Compiler' }, { id: 'C', text: 'Operating system' }, { id: 'D', text: 'Antivirus' }], correctOptionId: 'A', commonDistractorId: 'C' },
      {
        id: 'Y5-ICT-T1',
        number: 1,
        type: 'theory',
        topic: 'Hardware Units & Main Memory',
        maxMarks: 5,
        prompt: '(a) Mention three (3) major hardware units. [3 marks]\n(b) Mention the two (2) main parts of the main memory. [2 marks]',
        markingGuide: '(a) [3 marks]: Award 1 mark each for any three (3) of the four major hardware units: Input unit, Output unit, Storage unit, Central Processing Unit (CPU). (b) [2 marks]: Award 1 mark each for the two (2) main parts of main memory: Read-Only Memory (ROM) and Random Access Memory (RAM).',
      },
      {
        id: 'Y5-ICT-T2',
        number: 2,
        type: 'theory',
        topic: 'Classification by Purpose & Size',
        maxMarks: 5,
        prompt: '(a) Mention three (3) examples of general-purpose computers. [3 marks]\n(b) Mention two (2) classes of computers by size. [2 marks]',
        markingGuide: '(a) [3 marks]: Award 1 mark each for Desktop computers, Laptop computers, Tablet computers. (b) [2 marks]: Award 1 mark each for any two (2) classes/examples: Supercomputers (e.g., Fugaku), Mainframe computers (e.g., IBM mainframe computers), Minicomputers (e.g., PDP-11), Microcomputers (e.g., Desktop, Laptop, Tablet).',
      },
      {
        id: 'Y5-ICT-T3',
        number: 3,
        type: 'theory',
        topic: 'Fourth & Fifth Generation Computers',
        maxMarks: 5,
        prompt: '(a) Mention three (3) features of fourth-generation computers. [3 marks]\n(b) Mention two (2) examples of fifth-generation computers. [2 marks]',
        markingGuide: '(a) [3 marks]: Award 1 mark each for any three (3) features: They were smaller in size; They were faster; They were more reliable; They were less expensive; They led to the development of personal computers (also accept: used microprocessors and VLSI technology). (b) [2 marks]: Award 1 mark each for Voice assistants and Robots.',
      },
      {
        id: 'Y5-ICT-T4',
        number: 4,
        type: 'theory',
        topic: 'Computer Users & Professionals',
        maxMarks: 5,
        prompt: '(a) Mention three (3) examples of computer users or professionals. [3 marks]\n(b) Mention two (2) examples of computer end users. [2 marks]',
        markingGuide: '(a) [3 marks]: Award 1 mark each for any three (3) valid examples: Computer Programmer (System Programmer / Application Programmer), Computer Operator, Policymaker (also accept: Software Developer, Software Engineer, System Analyst, Computer Engineer). (b) [2 marks]: Award 1 mark each for any two (2) valid everyday users: Teachers, Doctors, Lawyers, Accountants, Students, Bankers.',
      },
    ],
  },
  {
    id: 'EXAM-Y6-ICT',
    yearGroup: 6,
    subjectId: 'SUB-ICT',
    term: 'FIRST TERM EXAMINATION — 2026/2027 ACADEMIC SESSION',
    title: 'Year 6 I.C.T',
    totalMarks: 60,
    questions: [
      { id: 'Y6-ICT-O1', number: 1, type: 'objective', topic: 'Communication Channels', maxMarks: 1, prompt: 'Which of the following is an example of a wired communication medium?', options: [{ id: 'A', text: 'Copper cable' }, { id: 'B', text: 'Wireless media' }, { id: 'C', text: 'Wi-Fi signal' }, { id: 'D', text: 'Bluetooth' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y6-ICT-O2', number: 2, type: 'objective', topic: 'Communication Channels', maxMarks: 1, prompt: 'Communication without physical cables in a network is known as __________.', options: [{ id: 'A', text: 'wired media' }, { id: 'B', text: 'wireless media' }, { id: 'C', text: 'coaxial cable' }, { id: 'D', text: 'fibre-optic cable' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O3', number: 3, type: 'objective', topic: 'Types of Computer Networks', maxMarks: 1, prompt: 'Computer networks are categorized according to the __________ they cover.', options: [{ id: 'A', text: 'geographical area' }, { id: 'B', text: 'cable colour' }, { id: 'C', text: 'screen size' }, { id: 'D', text: 'keyboard type' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y6-ICT-O4', number: 4, type: 'objective', topic: 'Types of Computer Networks', maxMarks: 1, prompt: 'Which network connects computers within a limited area such as a home, school, or office building?', options: [{ id: 'A', text: 'Local Area Network' }, { id: 'B', text: 'Metropolitan Area Network' }, { id: 'C', text: 'Wide Area Network' }, { id: 'D', text: 'Physical topology' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y6-ICT-O5', number: 5, type: 'objective', topic: 'Network Components', maxMarks: 1, prompt: 'A computer that manages resources and provides storage for programs and data on a network is called a __________.', options: [{ id: 'A', text: 'workstation' }, { id: 'B', text: 'server' }, { id: 'C', text: 'router' }, { id: 'D', text: 'switch' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O6', number: 6, type: 'objective', topic: 'Network Components', maxMarks: 1, prompt: 'The individual computers connected to a network are called __________.', options: [{ id: 'A', text: 'servers' }, { id: 'B', text: 'workstations' }, { id: 'C', text: 'backbones' }, { id: 'D', text: 'hubs' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O7', number: 7, type: 'objective', topic: 'Types of Computer Networks', maxMarks: 1, prompt: 'Which network connects networks across a city or a large university campus?', options: [{ id: 'A', text: 'Local Area Network' }, { id: 'B', text: 'Metropolitan Area Network' }, { id: 'C', text: 'Wide Area Network' }, { id: 'D', text: 'Bus topology' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y6-ICT-O8', number: 8, type: 'objective', topic: 'Types of Computer Networks', maxMarks: 1, prompt: 'Which network connects computers and networks over different states or countries?', options: [{ id: 'A', text: 'Local Area Network' }, { id: 'B', text: 'Metropolitan Area Network' }, { id: 'C', text: 'Wide Area Network' }, { id: 'D', text: 'Star topology' }], correctOptionId: 'C', commonDistractorId: 'B' },
      { id: 'Y6-ICT-O9', number: 9, type: 'objective', topic: 'Types of Computer Networks', maxMarks: 1, prompt: 'The Internet and bank ATM networks are examples of a __________.', options: [{ id: 'A', text: 'Local Area Network' }, { id: 'B', text: 'Metropolitan Area Network' }, { id: 'C', text: 'Wide Area Network' }, { id: 'D', text: 'Ring topology' }], correctOptionId: 'C', commonDistractorId: 'B' },
      { id: 'Y6-ICT-O10', number: 10, type: 'objective', topic: 'LAN vs WAN', maxMarks: 1, prompt: 'Which network depends on an Internet Service Provider (ISP)?', options: [{ id: 'A', text: 'Local Area Network' }, { id: 'B', text: 'Wide Area Network' }, { id: 'C', text: 'Physical topology' }, { id: 'D', text: 'Ethernet' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O11', number: 11, type: 'objective', topic: 'LAN vs WAN', maxMarks: 1, prompt: 'Which network has a higher bandwidth of about 100 Mbps?', options: [{ id: 'A', text: 'Local Area Network' }, { id: 'B', text: 'Wide Area Network' }, { id: 'C', text: 'Metropolitan Area Network' }, { id: 'D', text: 'Ring topology' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y6-ICT-O12', number: 12, type: 'objective', topic: 'LAN vs WAN', maxMarks: 1, prompt: 'Most Local Area Networks (LANs) use __________ as their network standard.', options: [{ id: 'A', text: 'Ethernet' }, { id: 'B', text: 'Backbone' }, { id: 'C', text: 'Bandwidth' }, { id: 'D', text: 'Topology' }], correctOptionId: 'A', commonDistractorId: 'C' },
      { id: 'Y6-ICT-O13', number: 13, type: 'objective', topic: 'LAN vs WAN', maxMarks: 1, prompt: 'Which network is cheaper to set up and less likely to experience congestion?', options: [{ id: 'A', text: 'Wide Area Network' }, { id: 'B', text: 'Local Area Network' }, { id: 'C', text: 'Metropolitan Area Network' }, { id: 'D', text: 'Mesh network' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O14', number: 14, type: 'objective', topic: 'Network Topology', maxMarks: 1, prompt: 'How different devices are arranged and interconnected and how data is transferred between them is called __________.', options: [{ id: 'A', text: 'network topology' }, { id: 'B', text: 'bandwidth' }, { id: 'C', text: 'congestion' }, { id: 'D', text: 'communication channel' }], correctOptionId: 'A', commonDistractorId: 'D' },
      { id: 'Y6-ICT-O15', number: 15, type: 'objective', topic: 'Network Topology', maxMarks: 1, prompt: 'A computer, printer, or scanner connected to a network is called a __________.', options: [{ id: 'A', text: 'node' }, { id: 'B', text: 'backbone' }, { id: 'C', text: 'cable' }, { id: 'D', text: 'protocol' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y6-ICT-O16', number: 16, type: 'objective', topic: 'Network Topology', maxMarks: 1, prompt: 'Which form of topology describes how cables, routers, switches, and computers are physically connected?', options: [{ id: 'A', text: 'Logical topology' }, { id: 'B', text: 'Physical topology' }, { id: 'C', text: 'Wireless media' }, { id: 'D', text: 'Bandwidth' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O17', number: 17, type: 'objective', topic: 'Network Topology', maxMarks: 1, prompt: 'Which form of topology describes how data passes through the network from one node to another?', options: [{ id: 'A', text: 'Physical topology' }, { id: 'B', text: 'Logical topology' }, { id: 'C', text: 'Star topology' }, { id: 'D', text: 'Tree topology' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O18', number: 18, type: 'objective', topic: 'Bus & Ring Topologies', maxMarks: 1, prompt: 'In bus topology, the central cable that connects all devices on the network is called the __________.', options: [{ id: 'A', text: 'backbone' }, { id: 'B', text: 'switch' }, { id: 'C', text: 'hub' }, { id: 'D', text: 'router' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y6-ICT-O19', number: 19, type: 'objective', topic: 'Bus & Ring Topologies', maxMarks: 1, prompt: 'Which network topology is relatively inexpensive and used by Ethernet systems for small networks?', options: [{ id: 'A', text: 'Bus topology' }, { id: 'B', text: 'Mesh topology' }, { id: 'C', text: 'Tree topology' }, { id: 'D', text: 'Star topology' }], correctOptionId: 'A', commonDistractorId: 'D' },
      { id: 'Y6-ICT-O20', number: 20, type: 'objective', topic: 'Bus & Ring Topologies', maxMarks: 1, prompt: 'In which topology is each computer connected to exactly two other computers so messages travel in a loop?', options: [{ id: 'A', text: 'Star topology' }, { id: 'B', text: 'Ring topology' }, { id: 'C', text: 'Bus topology' }, { id: 'D', text: 'Tree topology' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y6-ICT-O21', number: 21, type: 'objective', topic: 'Star, Tree & Mesh Topologies', maxMarks: 1, prompt: 'Which topology connects all network devices to a central device such as a hub, switch, or router?', options: [{ id: 'A', text: 'Bus topology' }, { id: 'B', text: 'Ring topology' }, { id: 'C', text: 'Star topology' }, { id: 'D', text: 'Partial mesh' }], correctOptionId: 'C', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O22', number: 22, type: 'objective', topic: 'Star, Tree & Mesh Topologies', maxMarks: 1, prompt: 'Which is the most preferred and popular network topology used in many home networks?', options: [{ id: 'A', text: 'Ring topology' }, { id: 'B', text: 'Star topology' }, { id: 'C', text: 'Bus topology' }, { id: 'D', text: 'Full mesh' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y6-ICT-O23', number: 23, type: 'objective', topic: 'Star, Tree & Mesh Topologies', maxMarks: 1, prompt: 'In star topology, the entire network becomes unusable if the __________ fails.', options: [{ id: 'A', text: 'central device' }, { id: 'B', text: 'printer' }, { id: 'C', text: 'scanner' }, { id: 'D', text: 'workstation' }], correctOptionId: 'A', commonDistractorId: 'D' },
      { id: 'Y6-ICT-O24', number: 24, type: 'objective', topic: 'Star, Tree & Mesh Topologies', maxMarks: 1, prompt: 'Which topology is a combination of multiple star topologies joined together using a bus topology?', options: [{ id: 'A', text: 'Ring topology' }, { id: 'B', text: 'Tree topology' }, { id: 'C', text: 'Mesh topology' }, { id: 'D', text: 'Logical topology' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y6-ICT-O25', number: 25, type: 'objective', topic: 'Star, Tree & Mesh Topologies', maxMarks: 1, prompt: 'A mesh network in which every device connects to every other device is called a __________.', options: [{ id: 'A', text: 'partial mesh' }, { id: 'B', text: 'full mesh' }, { id: 'C', text: 'backbone' }, { id: 'D', text: 'workstation' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O26', number: 26, type: 'objective', topic: 'Star, Tree & Mesh Topologies', maxMarks: 1, prompt: 'A mesh network in which some devices connect only to certain other devices is called a __________.', options: [{ id: 'A', text: 'full mesh' }, { id: 'B', text: 'partial mesh' }, { id: 'C', text: 'central device' }, { id: 'D', text: 'server' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O27', number: 27, type: 'objective', topic: 'Word Processing', maxMarks: 1, prompt: 'What is the process of creating, editing, formatting, saving, and printing documents using a computer?', options: [{ id: 'A', text: 'Mail merge' }, { id: 'B', text: 'Spell checking' }, { id: 'C', text: 'Word processing' }, { id: 'D', text: 'Page preview' }], correctOptionId: 'C', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O28', number: 28, type: 'objective', topic: 'Word Processing Features', maxMarks: 1, prompt: 'Which feature automatically moves words that extend beyond the right margin to the next line?', options: [{ id: 'A', text: 'Mail merge' }, { id: 'B', text: 'Word wrap' }, { id: 'C', text: 'Zoom control' }, { id: 'D', text: 'Scroll bar' }], correctOptionId: 'B', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O29', number: 29, type: 'objective', topic: 'Word Processing Features', maxMarks: 1, prompt: 'Which feature compares typed words with the computer\'s internal dictionary to find errors?', options: [{ id: 'A', text: 'Word wrap' }, { id: 'B', text: 'Ruler' }, { id: 'C', text: 'Title bar' }, { id: 'D', text: 'Spell checker' }], correctOptionId: 'D', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O30', number: 30, type: 'objective', topic: 'Word Processing Features', maxMarks: 1, prompt: 'Which feature allows a user to search for a word and change it to another word throughout a document?', options: [{ id: 'A', text: 'Word wrap' }, { id: 'B', text: 'Print preview' }, { id: 'C', text: 'Find and Replace' }, { id: 'D', text: 'Scroll bar' }], correctOptionId: 'C', commonDistractorId: 'B' },
      { id: 'Y6-ICT-O31', number: 31, type: 'objective', topic: 'Word Processing Features', maxMarks: 1, prompt: 'Which feature creates personalised letters from a form document and a list of names and addresses?', options: [{ id: 'A', text: 'Mail merge' }, { id: 'B', text: 'Word wrap' }, { id: 'C', text: 'Zoom control' }, { id: 'D', text: 'Title bar' }], correctOptionId: 'A', commonDistractorId: 'B' },
      { id: 'Y6-ICT-O32', number: 32, type: 'objective', topic: 'Word Processing Features', maxMarks: 1, prompt: 'Viewing how a document will look on paper before printing it is called __________.', options: [{ id: 'A', text: 'mail merge' }, { id: 'B', text: 'word wrap' }, { id: 'C', text: 'font style' }, { id: 'D', text: 'preview' }], correctOptionId: 'D', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O33', number: 33, type: 'objective', topic: 'Word Processing Advantages', maxMarks: 1, prompt: 'Which of the following is an advantage of word processing over writing by hand?', options: [{ id: 'A', text: 'Requires a computer to view' }, { id: 'B', text: 'Faster and easier to correct mistakes' }, { id: 'C', text: 'Data loss from malfunction' }, { id: 'D', text: 'Symbols not easily accessible' }], correctOptionId: 'B', commonDistractorId: 'C' },
      { id: 'Y6-ICT-O34', number: 34, type: 'objective', topic: 'Microsoft Word Environment', maxMarks: 1, prompt: 'Which part of the Microsoft Word environment displays the name of the document and the program?', options: [{ id: 'A', text: 'Scroll Bar' }, { id: 'B', text: 'Ruler' }, { id: 'C', text: 'Title Bar' }, { id: 'D', text: 'Document Area' }], correctOptionId: 'C', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O35', number: 35, type: 'objective', topic: 'Microsoft Word Environment', maxMarks: 1, prompt: 'Which part of the Microsoft Word environment contains groups of commands and tools used to work on a document?', options: [{ id: 'A', text: 'Scroll Bar' }, { id: 'B', text: 'Title Bar' }, { id: 'C', text: 'Zoom Control' }, { id: 'D', text: 'Ribbon' }], correctOptionId: 'D', commonDistractorId: 'B' },
      { id: 'Y6-ICT-O36', number: 36, type: 'objective', topic: 'Microsoft Word Environment', maxMarks: 1, prompt: 'Which part of the Microsoft Word environment helps to set margins and position text?', options: [{ id: 'A', text: 'Title Bar' }, { id: 'B', text: 'Ruler' }, { id: 'C', text: 'Scroll Bar' }, { id: 'D', text: 'Menu Bar' }], correctOptionId: 'B', commonDistractorId: 'D' },
      { id: 'Y6-ICT-O37', number: 37, type: 'objective', topic: 'Microsoft Word Environment', maxMarks: 1, prompt: 'The space in Microsoft Word where text is typed and edited is called the __________.', options: [{ id: 'A', text: 'Document Area' }, { id: 'B', text: 'Title Bar' }, { id: 'C', text: 'Zoom Control' }, { id: 'D', text: 'Scroll Bar' }], correctOptionId: 'A', commonDistractorId: 'C' },
      { id: 'Y6-ICT-O38', number: 38, type: 'objective', topic: 'Microsoft Word Environment', maxMarks: 1, prompt: 'Which tool in Microsoft Word is used to move up, down, left, or right through a document?', options: [{ id: 'A', text: 'Ruler' }, { id: 'B', text: 'Title Bar' }, { id: 'C', text: 'Scroll Bar' }, { id: 'D', text: 'Ribbon' }], correctOptionId: 'C', commonDistractorId: 'A' },
      { id: 'Y6-ICT-O39', number: 39, type: 'objective', topic: 'Microsoft Word Environment', maxMarks: 1, prompt: 'Which part of the Microsoft Word window is used to increase or decrease the size of the document on screen?', options: [{ id: 'A', text: 'Title Bar' }, { id: 'B', text: 'Menu Bar' }, { id: 'C', text: 'Ruler' }, { id: 'D', text: 'Zoom Control' }], correctOptionId: 'D', commonDistractorId: 'B' },
      { id: 'Y6-ICT-O40', number: 40, type: 'objective', topic: 'Microsoft Word Environment', maxMarks: 1, prompt: 'Which part of Microsoft Word contains menus that provide commands for working with a document?', options: [{ id: 'A', text: 'Scroll Bar' }, { id: 'B', text: 'Menu Bar' }, { id: 'C', text: 'Document Area' }, { id: 'D', text: 'Zoom Control' }], correctOptionId: 'B', commonDistractorId: 'D' },
      {
        id: 'Y6-ICT-T1',
        number: 1,
        type: 'theory',
        topic: 'Computer Networks & Communication Channels',
        maxMarks: 5,
        prompt: '(a) What is a computer network? [3 marks]\n(b) What is a communication channel? [2 marks]',
        markingGuide: '(a) [3 marks]: A computer network is a group of computers and electronic devices linked together by a communication channel so that they can share resources. (b) [2 marks]: A communication channel is the pathway through which data passes as it is transmitted from the sending device to the receiving device.',
      },
      {
        id: 'Y6-ICT-T2',
        number: 2,
        type: 'theory',
        topic: 'Types & Uses of Computer Networks',
        maxMarks: 5,
        prompt: '(a) Mention three (3) types of computer network. [3 marks]\n(b) Mention two (2) uses of a computer network. [2 marks]',
        markingGuide: '(a) [3 marks]: Award 1 mark each for Local Area Network (LAN), Metropolitan Area Network (MAN), Wide Area Network (WAN). (b) [2 marks]: Award 1 mark each for any two (2) valid uses: File sharing, Hardware sharing (e.g., sharing printers), Software sharing, Data and information sharing, Centralized data management.',
      },
      {
        id: 'Y6-ICT-T3',
        number: 3,
        type: 'theory',
        topic: 'Network Topologies',
        maxMarks: 5,
        prompt: '(a) Mention three (3) types of network topology. [3 marks]\n(b) Mention two (2) advantages of mesh topology. [2 marks]',
        markingGuide: '(a) [3 marks]: Award 1 mark each for any three (3) of the five basic types: Bus topology, Ring topology, Star topology, Tree topology, Mesh topology. (b) [2 marks]: Award 1 mark each for any two (2) valid advantages: Mesh topology is strong and troubleshooting is relatively easy; Each connection can carry its own load; It is easier to maintain; Tracing faults is easier; It provides security and privacy.',
      },
      {
        id: 'Y6-ICT-T4',
        number: 4,
        type: 'theory',
        topic: 'Word Processing Software & Uses',
        maxMarks: 5,
        prompt: '(a) Mention three (3) examples of word processing software. [3 marks]\n(b) Mention two (2) uses of word processing. [2 marks]',
        markingGuide: '(a) [3 marks]: Award 1 mark each for any three (3) valid examples: Microsoft Word, Google Docs, WordPad, WordPerfect, OpenOffice, Pages, AbiWord. (b) [2 marks]: Award 1 mark each for any two (2) valid uses: Text formatting, Text editing (copy, cut, paste, delete), Word wrap, Grammatical correction, Previewing documents before printing, Printing documents, Find and replace, Spell checking, Mail merge (or creating letters, reports, flyers, résumés).',
      },
    ],
  },
];

export const ICT_WEEKLY_NOTES: WeeklyLessonNote[] = [
  // ============================================================================
  // YEAR 4 WEEKLY LESSON NOTES (WEEKS 1 - 10)
  // ============================================================================
  {
    id: 'NOTE-Y4-W1',
    yearGroup: 4,
    subjectCode: 'ICT',
    week: 1,
    dateLabel: '16th September, 2026',
    aspect: 'Importance of Computers',
    topic: 'The Computer',
    walt: ['What a computer is', 'Characteristics of a computer'],
    keyVocabulary: ['Computer', 'data', 'input', 'process', 'output', 'information'],
    newWords: ['Electronic', 'device', 'program', 'information'],
    learningObjectives: {
      cognitive: 'Define a computer and list its characteristics.',
      affective: 'Show interest in the proper use of computers.',
      psychomotor: 'Identify examples of computer characteristics from given situations.',
    },
    takeawayContent: `WHAT IS A COMPUTER?
A computer is an electronic device which accepts data as input, processes it under a set of instructions called programs, and gives out result called information.

CHARACTERISTICS OF A COMPUTER
1. Speed: A computer is very fast and can solve complex problems faster than any human.
2. Accuracy: A computer gives accurate results of whatever input it receives based on its programs.
3. Diligence: Computers can work for a long time without getting tired or creating any error.
4. Versatility: A computer can be used to perform different types of work at the same time.
5. Storage Capacity: A computer can be used to store large files which can normally take a lot of space.`,
    homeFun: 'Draw a computer and label any three parts.',
  },
  {
    id: 'NOTE-Y4-W2',
    yearGroup: 4,
    subjectCode: 'ICT',
    week: 2,
    dateLabel: '21st September, 2026',
    aspect: 'Importance of Computer',
    topic: 'Uses of Computers',
    walt: ['Uses of computers in different areas of life'],
    keyVocabulary: ['Business', 'school', 'hospital', 'bank', 'transport', 'entertainment'],
    newWords: ['Marketing', 'scheduling', 'monitoring', 'defence'],
    learningObjectives: {
      cognitive: 'Identify places where computers are used.',
      affective: 'Appreciate the importance of computers in everyday life.',
      psychomotor: 'Match different places with their uses of computers.',
    },
    takeawayContent: `USES OF COMPUTERS
Computers are used in many areas of life to make work easier and faster:
1. Business: Computers are used for marketing, planning, and keeping records.
2. Schools: Computers are used for teaching, learning, preparing lessons, and keeping records.
3. Airports: Computers are used for flight scheduling and monitoring air traffic.
4. Hospitals: Computers are used to keep patients' records and monitor patients.
5. Supermarkets: Computers are used to record sales and manage stock.
6. Railway Stations: Computers are used for scheduling and monitoring railway services.
7. Banks: Computers are used to manage accounts and process transactions.
8. Transport: Computers are used for ticket booking and scheduling journeys.
9. Marketing: Computers are used to advertise products and services.
10. Entertainment: Computers are used for watching movies, listening to music, and playing games.
11. Defence: Computers are used for communication, monitoring, and record keeping.`,
    homeFun: 'Write five places where computers are used.',
  },
  {
    id: 'NOTE-Y4-W3',
    yearGroup: 4,
    subjectCode: 'ICT',
    week: 3,
    dateLabel: '28th September, 2026',
    aspect: 'Advantages of Using Computers',
    topic: 'Advantages and Disadvantages of Using Computers',
    walt: ['Advantages of using computers', 'Disadvantages of using computers'],
    keyVocabulary: ['Advantages', 'disadvantages', 'speed', 'storage', 'communication', 'virus'],
    newWords: ['Productivity', 'reliability', 'privacy', 'electronic waste'],
    learningObjectives: {
      cognitive: 'State advantages and disadvantages of using computers.',
      affective: 'Develop responsible attitudes towards the use of computers.',
      psychomotor: 'Sort examples into advantages and disadvantages.',
    },
    takeawayContent: `ADVANTAGES OF USING COMPUTERS
1. Saves Time: Computers can complete tasks quickly.
2. Speed: Computers process data very quickly.
3. Quality: Computers can produce neat and accurate work.
4. Increases Productivity: Computers help people complete more work in less time.
5. Storage Capacity: Computers can store large amounts of information.
6. Versatility: Computers can perform different types of tasks.
7. Reliability: Computers can perform tasks repeatedly without getting tired.
8. Communication: Computers make communication and sharing of information easier.

DISADVANTAGES OF USING COMPUTERS
1. Computer Crimes: Computers can be used to commit crimes such as fraud.
2. Unemployment: Some jobs may be replaced by computers and machines.
3. Wastage of Time: Computers can be used for activities that waste time.
4. Computer Viruses: Viruses can damage computer programs and files.
5. Privacy Violation: Personal information can be accessed without permission.
6. Health Risks: Excessive computer use can cause eye strain and poor posture.
7. Environmental Impact: Old computers can produce electronic waste.`,
    homeFun: 'Write three advantages and three disadvantages of using computers.',
  },
  {
    id: 'NOTE-Y4-W4',
    yearGroup: 4,
    subjectCode: 'ICT',
    week: 4,
    dateLabel: '5th October, 2026',
    aspect: 'Computer Hardware',
    topic: 'Computer Hardware',
    walt: ['Meaning of computer hardware', 'Examples of computer hardware'],
    keyVocabulary: ['Hardware', 'physical', 'monitor', 'keyboard', 'mouse', 'scanner'],
    newWords: ['System unit', 'speaker', 'flash drive'],
    learningObjectives: {
      cognitive: 'Define hardware and identify examples.',
      affective: 'Show care when handling computer hardware.',
      psychomotor: 'Identify hardware devices correctly.',
    },
    takeawayContent: `COMPUTER HARDWARE
Computer hardware refers to all the physical parts of a computer system that can be seen and touched.

EXAMPLES OF COMPUTER HARDWARE
1. Monitor
2. Keyboard
3. Mouse
4. Speakers
5. System Unit
6. Scanner
7. Flash Drive`,
    homeFun: 'Label the computer hardware devices.',
  },
  {
    id: 'NOTE-Y4-W5',
    yearGroup: 4,
    subjectCode: 'ICT',
    week: 5,
    dateLabel: '12th October, 2026',
    aspect: 'Hardware Components',
    topic: 'Hardware Components',
    walt: ['Input devices', 'Output devices', 'Processing devices', 'Storage devices'],
    keyVocabulary: ['Input', 'output', 'processing', 'storage', 'device'],
    newWords: ['CPU', 'scanner', 'projector', 'memory card'],
    learningObjectives: {
      cognitive: 'Identify the four groups of hardware components.',
      affective: 'Appreciate the functions of different hardware components.',
      psychomotor: 'Classify hardware devices.',
    },
    takeawayContent: `HARDWARE COMPONENTS
Computer hardware can be grouped into four main components:
1. Input Devices
2. Output Devices
3. Processing Devices
4. Storage Devices

1. INPUT DEVICES
Input devices are hardware components used to enter data and instructions into a computer.
Examples: Keyboard, Mouse, Scanner, Webcam, Joystick, Microphone.

2. OUTPUT DEVICES
Output devices are hardware components used to display or produce the results of computer processing.
Examples: Monitor, Printer, Projector, Speakers, Headphones.

3. PROCESSING DEVICES
Processing devices are hardware components that process data entered into the computer.
Example: Central Processing Unit (CPU).

4. STORAGE DEVICES
Storage devices are hardware components used to store data and information for future use.
Examples: Hard Disk Drive, CD/DVD, Flash Drive, Memory Card.`,
    homeFun: 'Draw one device from each hardware group.',
  },
  {
    id: 'NOTE-Y4-W6',
    yearGroup: 4,
    subjectCode: 'ICT',
    week: 6,
    dateLabel: '19th October, 2026',
    aspect: 'Computer Software',
    topic: 'Computer Software',
    walt: ['Meaning of computer software', 'Types of computer software'],
    keyVocabulary: ['Software', 'program', 'system software', 'application software', 'operating system'],
    newWords: ['Operating system', 'application'],
    learningObjectives: {
      cognitive: 'Define software and identify two types.',
      affective: 'Appreciate the importance of software.',
      psychomotor: 'Classify software examples.',
    },
    takeawayContent: `COMPUTER SOFTWARE
Software is the set of programs and instructions that tells a computer what to do. Unlike hardware, software cannot be physically seen or touched.

TYPES OF COMPUTER SOFTWARE
There are two main types of computer software:
1. System Software
2. Application Software

1. SYSTEM SOFTWARE
System software controls and manages the operations of a computer. An important type of system software is the Operating System (OS), which manages the computer and allows other programs to run.
Examples: Microsoft Windows, Android, iOS, Linux.

2. APPLICATION SOFTWARE
Application software consists of programs designed to help users perform specific tasks.
Examples: Microsoft Word, Microsoft Paint, Calculator, Web browsers, Computer games.`,
    homeFun: 'Write four examples of application software.',
  },
  {
    id: 'NOTE-Y4-W7',
    yearGroup: 4,
    subjectCode: 'ICT',
    week: 7,
    dateLabel: '26th October, 2026',
    aspect: 'Computer Peopleware',
    topic: 'Computer Peopleware',
    walt: ['Meaning of computer peopleware', 'Computer professionals', 'Computer end users'],
    keyVocabulary: ['Peopleware', 'professional', 'end user', 'programmer', 'developer'],
    newWords: ['Programmer', 'developer', 'system analyst', 'end user'],
    learningObjectives: {
      cognitive: 'Explain peopleware and distinguish between computer professionals and end users.',
      affective: 'Appreciate the work of people who develop, use, and maintain computers.',
      psychomotor: 'Classify examples of people into computer professionals and computer end users.',
    },
    takeawayContent: `COMPUTER PEOPLEWARE
Peopleware refers to the people who use, develop, operate, or maintain computer systems.

TYPES OF COMPUTER PEOPLEWARE
There are two main types:
1. Computer Professionals: People who have specialised knowledge and training in computers (e.g., Programmers, Software Developers, Software Engineers, System Analysts, Computer Engineers).
2. Computer End Users: People who use computers to perform their daily activities (e.g., Teachers, Doctors, Lawyers, Accountants, Students).`,
    homeFun: 'List three examples of computer professionals and three examples of computer end users.',
  },
  {
    id: 'NOTE-Y4-W8',
    yearGroup: 4,
    subjectCode: 'ICT',
    week: 8,
    dateLabel: '2nd November, 2026',
    aspect: 'System Unit',
    topic: 'The System Unit (External and Internal Features)',
    walt: ['Meaning of system unit', 'External features of the system unit', 'Internal features and their functions'],
    keyVocabulary: ['System unit', 'power button', 'reset button', 'port', 'drive bay', 'motherboard', 'processor', 'cooling fan', 'PSU'],
    newWords: ['External', 'internal', 'casing', 'motherboard', 'CMOS battery'],
    learningObjectives: {
      cognitive: 'Define the system unit and identify its external and internal features with their functions.',
      affective: 'Show care when handling the system unit and its internal components.',
      psychomotor: 'Classify system unit parts into external and internal features.',
    },
    takeawayContent: `THE SYSTEM UNIT
The system unit is the main case of a desktop computer that contains important electronic components used to operate the computer. It is also called the computer case or computer casing.

PART 1: EXTERNAL FEATURES OF THE SYSTEM UNIT
External features are parts of the system unit that can be seen from outside:
1. Power Button: Used to turn the computer on.
2. Reset Button: Used to restart the computer.
3. Ports: Connection points used to connect external devices to the computer (e.g., USB, HDMI, Ethernet ports).
4. Drive Bays: Spaces in the computer case designed to hold storage or optical drives.

PART 2: INTERNAL FEATURES OF THE SYSTEM UNIT
Internal features are components found inside the system unit:
1. Motherboard: The main circuit board of a computer that connects many of the computer's components together.
2. Hard Disk Drive: A storage device used to store data and programs.
3. Cooling Fan: Helps to remove heat from computer components and prevent them from overheating.
4. CMOS Battery: Provides power to maintain the computer's real-time clock and certain system settings when the computer is turned off.
5. Power Supply Unit (PSU): Supplies electrical power to the computer's internal components.
6. LAN Card: A hardware component that allows a computer to connect to a computer network.
7. Processor (CPU): Processes data and carries out instructions given to the computer.`,
    homeFun: 'Write four external features and five internal features of a system unit.',
  },
  {
    id: 'NOTE-Y4-W9',
    yearGroup: 4,
    subjectCode: 'ICT',
    week: 9,
    dateLabel: '9th November, 2026',
    aspect: 'Microsoft Paint',
    topic: 'Microsoft Paint',
    walt: ['Meaning and uses of Microsoft Paint', 'Parts of the Microsoft Paint environment'],
    keyVocabulary: ['Microsoft Paint', 'work area', 'toolbox', 'colour box', 'options'],
    newWords: ['Work area', 'toolbox', 'colour box', 'options'],
    learningObjectives: {
      cognitive: 'Explain what Microsoft Paint is and identify the four parts of the Paint environment.',
      affective: 'Appreciate the usefulness of Microsoft Paint for creating digital drawings.',
      psychomotor: 'Identify the Work Area, Toolbox, Colour Box, and Options in Microsoft Paint.',
    },
    takeawayContent: `WHAT IS MICROSOFT PAINT?
Microsoft Paint is a computer program used to create, edit, and colour pictures and drawings.

PARTS OF THE PAINT ENVIRONMENT
1. Work Area: The area where drawings and pictures are created or edited.
2. Toolbox: Contains tools used for drawing and editing in Microsoft Paint.
3. Colour Box: Used to select colours for drawings.
4. Options: Displays options related to the selected tool.`,
    homeFun: 'List and explain the four parts of the Microsoft Paint environment.',
  },

  // ============================================================================
  // YEAR 5 WEEKLY LESSON NOTES (WEEKS 1 - 10)
  // ============================================================================
  {
    id: 'NOTE-Y5-W1',
    yearGroup: 5,
    subjectCode: 'ICT',
    week: 1,
    dateLabel: '14th September, 2026',
    aspect: 'Computer System',
    topic: 'Computer System',
    walt: ['Computer system', 'Parts of a computer system', 'System unit', 'Computer peripherals'],
    keyVocabulary: ['Computer system', 'CPU', 'memory', 'peripheral', 'operating system'],
    newWords: ['Interconnected', 'component', 'peripheral'],
    learningObjectives: {
      cognitive: 'Explain a computer system and identify its main parts.',
      affective: 'Appreciate the importance of the different parts of a computer system.',
      psychomotor: 'Identify computer peripherals from pictures or actual devices.',
    },
    takeawayContent: `COMPUTER SYSTEM
A computer system is a system of interconnected components that work together to receive data, process it, store it, and produce information.
A complete computer system is made up of:
1. Central Processing Unit (CPU)
2. Memory and related electronic components
3. Peripheral devices
4. Operating system

SYSTEM UNIT
The system unit is the main part of a computer that contains essential components such as the CPU, motherboard, disk drives, memory chips, and power supply unit.

COMPUTER PERIPHERALS
Computer peripherals are devices connected to a computer system to help input data, produce output, or store data.
Examples: Monitor, Printer, Scanner, Keyboard, Mouse, Flash drive.`,
    homeFun: 'Mention three computer peripherals.',
  },
  {
    id: 'NOTE-Y5-W2',
    yearGroup: 5,
    subjectCode: 'ICT',
    week: 2,
    dateLabel: '21st September, 2026',
    aspect: 'Computer System',
    topic: 'Components and Functions of a Computer System',
    walt: ['Components of a computer system', 'Five major functions', 'Four major hardware units', 'CPU (CU & ALU)', 'Main memory (ROM & RAM)'],
    keyVocabulary: ['Input', 'output', 'storage', 'processing', 'control', 'CPU', 'RAM', 'ROM'],
    newWords: ['Arithmetic', 'logic', 'retrieve', 'interpret'],
    learningObjectives: {
      cognitive: 'Identify the major components, functions and hardware units of a computer.',
      affective: 'Appreciate the different functions performed by computer components.',
      psychomotor: 'Classify computer devices according to their functions.',
    },
    takeawayContent: `COMPONENTS OF A COMPUTER SYSTEM
A complete working computer system comprises two major components: Hardware and Software.

FIVE MAJOR FUNCTIONS OF A COMPUTER
1. INPUT – accepts data and instructions.
2. STORAGE – stores data and instructions.
3. PROCESSING – processes stored data.
4. CONTROL – controls the operations of the computer.
5. OUTPUT – communicates the results as information.

FOUR MAJOR HARDWARE UNITS
1. Input unit (Keyboard, mouse, scanner)
2. Output unit (Monitor, printer)
3. Storage unit (Hard drive, USB flash drive, CD and DVD)
4. Central Processing Unit (CPU):
   - Control Unit (CU): Retrieves and interprets instructions and controls the operations of the computer.
   - Arithmetic Logic Unit (ALU): Performs arithmetic calculations and logical operations, including comparisons.

MAIN MEMORY
1. Read-Only Memory (ROM): Contains instructions and programs needed to start and control the computer. Its contents are not normally lost when switched off.
2. Random Access Memory (RAM): Stores programs and data currently being used. It is temporary memory, so its contents are lost when switched off.`,
    homeFun: 'Write the full meanings of CPU, CU, ALU, RAM and ROM.',
  },
  {
    id: 'NOTE-Y5-W3',
    yearGroup: 5,
    subjectCode: 'ICT',
    week: 3,
    dateLabel: '28th September, 2026',
    aspect: 'System Software',
    topic: 'Computer System Software',
    walt: ['System software', 'Types of system software', 'Uses of computer software'],
    keyVocabulary: ['System software', 'operating system', 'utility', 'translator', 'compiler'],
    newWords: ['Interpreter', 'assembler', 'antivirus', 'backup'],
    learningObjectives: {
      cognitive: 'Define system software and identify its types.',
      affective: 'Appreciate the importance of system software.',
      psychomotor: 'Classify examples of system software.',
    },
    takeawayContent: `SYSTEM SOFTWARE
System software is a type of software that controls and manages the operations of a computer system.
Types of system software include:
1. Operating Systems: Manages the hardware and other programs (e.g., Microsoft Windows, Linux, UNIX).
2. Utility Software: Helps to maintain, protect, and manage a computer system (e.g., Antivirus software, Backup software, File management software).
3. Translators: Converts programs written in programming languages into a form the computer can understand (Compiler, Interpreter, Assembler).

USES OF COMPUTER SOFTWARE
1. Manage computer operations.
2. Protect and maintain the computer.
3. Translate computer programs.
4. Create and edit documents.
5. Draw and design.
6. Communicate with others.
7. Provide entertainment.`,
    homeFun: 'Write three examples of system software.',
  },
  {
    id: 'NOTE-Y5-W4',
    yearGroup: 5,
    subjectCode: 'ICT',
    week: 4,
    dateLabel: '5th October, 2026',
    aspect: 'Computer Users',
    topic: 'Computer Users',
    walt: ['Computer user', 'Examples of computer users', 'Types of computer programmers'],
    keyVocabulary: ['User', 'programmer', 'operator', 'policymaker'],
    newWords: ['Programmer', 'operator', 'policymaker'],
    learningObjectives: {
      cognitive: 'Define a computer user and identify examples.',
      affective: 'Appreciate the different roles of computer users.',
      psychomotor: 'Match computer users with their duties.',
    },
    takeawayContent: `COMPUTER USER
A computer user is a person who uses a computer to perform tasks.

EXAMPLES OF COMPUTER USERS
1. Computer Programmer: Writes and tests computer programs.
2. Computer Operator: Operates and monitors a computer system.
3. Policymaker: Makes policies that guide the use and development of computer systems.

TYPES OF COMPUTER PROGRAMMERS
- System Programmer: Installs, customizes, and maintains the operating system.
- Application Programmer: Designs and tests program logic, and codes programs.`,
    homeFun: 'Write three computer users and their duties.',
  },
  {
    id: 'NOTE-Y5-W5',
    yearGroup: 5,
    subjectCode: 'ICT',
    week: 5,
    dateLabel: '12th October, 2026',
    aspect: 'Classification of Computers',
    topic: 'Classification of Computers by Type',
    walt: ['Analogue computers', 'Digital computers', 'Hybrid computers', 'Examples of each type'],
    keyVocabulary: ['Analogue', 'digital', 'hybrid', 'continuous data', 'binary'],
    newWords: ['Continuous', 'binary', 'hybrid'],
    learningObjectives: {
      cognitive: 'Identify the three types of computers based on type.',
      affective: 'Show interest in different types of computers.',
      psychomotor: 'Classify examples into analogue, digital or hybrid.',
    },
    takeawayContent: `CLASSIFICATION BY TYPE
Computers can be classified into three main types:
1. Analogue Computer: Processes continuous data such as temperature, speed, and pressure (e.g., Analogue thermometer, Automobile speedometer).
2. Digital Computer: Processes data using numbers and symbols. It represents data using binary digits, 0 and 1 (e.g., Desktop computer, Laptop, Smartphone).
3. Hybrid Computer: Combines the features of analogue and digital computers (e.g., Hospital monitoring systems, Petrol pump systems, Industrial control systems).`,
    homeFun: 'Write two examples of each type of computer.',
  },
  {
    id: 'NOTE-Y5-W6',
    yearGroup: 5,
    subjectCode: 'ICT',
    week: 6,
    dateLabel: '19th October, 2026',
    aspect: 'Classification of Computers',
    topic: 'Classification of Computers by Size',
    walt: ['Supercomputers', 'Mainframe computers', 'Minicomputers', 'Microcomputers'],
    keyVocabulary: ['Supercomputer', 'mainframe', 'minicomputer', 'microcomputer'],
    newWords: ['Mainframe', 'minicomputer', 'microcomputer'],
    learningObjectives: {
      cognitive: 'Identify the four groups of computers based on size.',
      affective: 'Appreciate the different uses of computers of different sizes.',
      psychomotor: 'Classify examples according to their group.',
    },
    takeawayContent: `CLASSIFICATION BY SIZE
Computers can be classified into four main groups according to their size:
1. Supercomputer: Very powerful computer that processes large amounts of data at very high speed. Used for weather forecasting and scientific research (e.g., Fugaku).
2. Mainframe Computer: Large computer that processes huge amounts of data and supports many users at the same time in banks and large organisations (e.g., IBM mainframe computers).
3. Minicomputer: Medium-sized computer that can support several users (e.g., PDP-11).
4. Microcomputer: Small computer designed mainly for individual use (e.g., Desktop, Laptop, Tablet).`,
    homeFun: 'List three examples of microcomputers.',
  },
  {
    id: 'NOTE-Y5-W7',
    yearGroup: 5,
    subjectCode: 'ICT',
    week: 7,
    dateLabel: '26th October, 2026',
    aspect: 'Classification of Computers',
    topic: 'Classification of Computers by Generation (1st – 5th Generations)',
    walt: [
      'First-generation computers (1940–1956)',
      'Second-generation computers (1956–1963)',
      'Third-generation computers (1965–1971)',
      'Fourth-generation computers (1971–1980)',
      'Fifth-generation computers (1982–Date)',
    ],
    keyVocabulary: ['Generation', 'vacuum tube', 'transistor', 'integrated circuit', 'microprocessor', 'VLSI', 'Artificial Intelligence'],
    newWords: ['Transistor', 'integrated circuit', 'microprocessor', 'VLSI', 'natural language'],
    learningObjectives: {
      cognitive: 'Identify the five generations of computers, their major technologies, and their key features.',
      affective: 'Appreciate how computer technology has developed over time.',
      psychomotor: 'Arrange the five computer generations in chronological order and match each to its core technology.',
    },
    takeawayContent: `CLASSIFICATION BY GENERATION
1. FIRST GENERATION (1940–1956): Used vacuum tubes (e.g., ENIAC). Very large, generated much heat, used lots of electricity, expensive, slower and less reliable.
2. SECOND GENERATION (1956–1963): Used transistors (e.g., IBM 1401). Smaller, more reliable, generated less heat, used less electricity, and faster than first generation.
3. THIRD GENERATION (1965–1971): Used Integrated Circuits (ICs) (e.g., IBM System/360). Smaller, faster, more reliable, required less maintenance, and less expensive to operate.
4. FOURTH GENERATION (1971–1980): Used microprocessors and VLSI (Very Large Scale Integration) technology (e.g., IBM PC). Smaller in size, faster, more reliable, less expensive, and led to the development of personal computers.
5. FIFTH GENERATION (1982–Date): Based on advanced technologies such as Artificial Intelligence (AI) and advanced microprocessor technology (e.g., voice assistants and robots). Supports AI and natural language processing, performs complex tasks, and is faster and more powerful than earlier generations.`,
    homeFun: 'List the five generations of computers alongside the main technology used in each generation.',
  },
  {
    id: 'NOTE-Y5-W8',
    yearGroup: 5,
    subjectCode: 'ICT',
    week: 8,
    dateLabel: '2nd November, 2026',
    aspect: 'Classification of Computers',
    topic: 'Classification of Computers by Purpose',
    walt: ['Classification by purpose', 'General-purpose computers', 'Special-purpose computers'],
    keyVocabulary: ['Purpose', 'general-purpose', 'special-purpose', 'task'],
    newWords: ['General-purpose', 'special-purpose'],
    learningObjectives: {
      cognitive: 'Explain the two groups of computers based on purpose.',
      affective: 'Appreciate the different purposes for which computers are designed.',
      psychomotor: 'Classify examples as general-purpose or special-purpose computers.',
    },
    takeawayContent: `CLASSIFICATION BY PURPOSE
Computers can be classified by purpose into two main groups:
1. General-Purpose Computers: Designed to perform many different tasks (e.g., Desktop computers, Laptop computers, Tablet computers).
2. Special-Purpose Computers: Designed to perform a single particular task (e.g., ATM machines, Digital clocks, Petrol pumps, Traffic-control systems).`,
    homeFun: 'Give three examples each of general-purpose and special-purpose computers.',
  },

  // ============================================================================
  // YEAR 6 WEEKLY LESSON NOTES (WEEKS 1 - 10)
  // ============================================================================
  {
    id: 'NOTE-Y6-W1',
    yearGroup: 6,
    subjectCode: 'ICT',
    week: 1,
    dateLabel: 'Week 1 — Term 1, 2026/2027',
    aspect: 'Computer Network',
    topic: 'Computer Network & Communication Channels',
    walt: ['Meaning of computer network', 'Communication channel', 'Examples of communication channels'],
    keyVocabulary: ['Computer network', 'communication channel', 'data', 'wired', 'wireless'],
    newWords: ['Transmission', 'copper', 'fibre-optic', 'coaxial'],
    learningObjectives: {
      cognitive: 'Define a computer network and communication channel.',
      affective: 'Appreciate the importance of communication in a network.',
      psychomotor: 'Identify wired and wireless communication channels.',
    },
    takeawayContent: `WHAT IS A COMPUTER NETWORK?
A computer network is a group of computers and electronic devices linked together by a communication channel so that they can share resources.

WHAT IS A COMMUNICATION CHANNEL?
A communication channel is the pathway through which data passes as it is transmitted from the sending device to the receiving device.

EXAMPLES OF COMMUNICATION CHANNELS
1. Wired media: Copper cable, fibre-optic cable, and coaxial cable.
2. Wireless media: Communication without physical cables (e.g., Wi-Fi, radio waves, Bluetooth).`,
    homeFun: 'Mention two examples of computer networks.',
  },
  {
    id: 'NOTE-Y6-W2',
    yearGroup: 6,
    subjectCode: 'ICT',
    week: 2,
    dateLabel: 'Week 2 — Term 1, 2026/2027',
    aspect: 'Computer Network',
    topic: 'Types and Uses of Computer Networks',
    walt: ['Types of computer networks', 'LAN', 'MAN', 'WAN', 'Uses of computer networks'],
    keyVocabulary: ['LAN', 'MAN', 'WAN', 'server', 'workstation', 'network'],
    newWords: ['Geographical', 'metropolitan', 'workstation', 'centralized'],
    learningObjectives: {
      cognitive: 'Identify and explain LAN, MAN and WAN.',
      affective: 'Appreciate the importance of computer networks.',
      psychomotor: 'Classify examples according to network type.',
    },
    takeawayContent: `TYPES OF COMPUTER NETWORKS
Computer networks are categorized according to the geographical area they cover:
1. Local Area Network (LAN): Connects computers and devices within a limited geographical area, such as a home, school, computer laboratory, or office building.
  - Server: A computer that manages resources and provides storage for programs and data on a network.
  - Workstation: The individual computers connected to a network.
2. Metropolitan Area Network (MAN): Connects networks across a city or a large university campus.
3. Wide Area Network (WAN): Connects computers and networks over a large geographical area, such as different states or countries (e.g., the Internet and bank ATM networks).

USES OF COMPUTER NETWORKS
1. File sharing
2. Hardware sharing (e.g., sharing printers)
3. Software sharing
4. Data and information sharing
5. Centralized data management`,
    homeFun: 'Write five uses of computer networks.',
  },
  {
    id: 'NOTE-Y6-W3',
    yearGroup: 6,
    subjectCode: 'ICT',
    week: 3,
    dateLabel: 'Week 3 — Term 1, 2026/2027',
    aspect: 'Computer Network',
    topic: 'Differences Between LAN and WAN',
    walt: ['Understand the differences between LAN and WAN', 'State characteristics of LAN and WAN'],
    keyVocabulary: ['LAN', 'WAN', 'ISP', 'bandwidth', 'Ethernet', 'congestion'],
    newWords: ['Bandwidth', 'ISP', 'Ethernet', 'congestion', 'administrator'],
    learningObjectives: {
      cognitive: 'State the differences between LAN and WAN.',
      affective: 'Appreciate the importance of computer networks in connecting computers.',
      psychomotor: 'Classify networks as LAN or WAN based on their characteristics.',
    },
    takeawayContent: `DIFFERENCES BETWEEN LAN AND WAN
1. Area Covered: LAN connects computers within a small physical area; WAN connects computers in different geographical locations.
2. ISP Dependence: LAN does not depend on an ISP; WAN depends on an Internet Service Provider (ISP).
3. Bandwidth: LAN has higher bandwidth (about 100 Mbps); WAN has lower bandwidth (about 4–6 Mbps).
4. Network Standard: Most LANs use Ethernet; WANs use services provided by network service providers.
5. Management & Security: LANs are private networks managed by dedicated administrators (more reliable and secure); WANs involve third-party providers.
6. Setup Cost: LAN setup cost is cheaper; WAN setup cost is higher.
7. Congestion: LANs are less congested; WANs are more likely to experience congestion.`,
    homeFun: 'State four differences between LAN and WAN.',
  },
  {
    id: 'NOTE-Y6-W4',
    yearGroup: 6,
    subjectCode: 'ICT',
    week: 4,
    dateLabel: 'Week 4 — Term 1, 2026/2027',
    aspect: 'Computer Network',
    topic: 'Network Topology (Bus, Ring, Star, Tree & Mesh)',
    walt: ['Explain network topology', 'Explain bus, ring, star, tree, and mesh topologies', 'State their advantages and disadvantages'],
    keyVocabulary: ['Topology', 'Node', 'Backbone', 'Bus', 'Ring', 'Star', 'Tree', 'Mesh', 'Hub', 'Switch', 'Router'],
    newWords: ['Physical topology', 'Logical topology', 'Full mesh', 'Partial mesh', 'Scalability'],
    learningObjectives: {
      cognitive: 'Explain network topology and identify bus, ring, star, tree, and mesh topologies with their advantages and disadvantages.',
      affective: 'Show interest in how computers and other devices are interconnected.',
      psychomotor: 'Distinguish between physical and logical topology and identify each network layout.',
    },
    takeawayContent: `NETWORK TOPOLOGY
Network topology describes how different devices (nodes) are arranged and interconnected and how data is transferred between them.
- Node: A computer, printer, scanner, or other device connected to a network.
- Physical Topology: Describes how cables, routers, switches, and computers are physically connected.
- Logical Topology: Describes how data passes through the network from one node to another.

Basic Types: Bus, Ring, Star, Tree, and Mesh topologies.

1. BUS TOPOLOGY
Uses a central cable (called the main wire or backbone) to connect all devices sequentially on a LAN. Used by Ethernet systems for small networks.
- Advantages: Easy to connect devices, requires less cable, inexpensive, easy to install for small networks.
- Disadvantages: Entire network shuts down if the main wire breaks; hard to locate faults; slower than ring topology.

2. RING TOPOLOGY
Each computer is connected to exactly two other computers so messages travel in a loop (clockwise or counterclockwise).
- Advantages: Connects over longer distances as each node regenerates signals; faster than bus networks.
- Disadvantages: Failure in any cable or device breaks the loop and shuts down the entire network; difficult to troubleshoot.

3. STAR TOPOLOGY
All network devices connect to a central device (hub, switch, or router). It is the most preferred and popular topology in home networks.
- Advantages: One malfunctioning node or cable does not affect the rest of the network; easy to set up and troubleshoot.
- Disadvantages: If the central device fails, the entire network becomes unusable; requires more cable than bus topology.

4. TREE TOPOLOGY
A combination of multiple star topologies joined together using a bus topology, arranged in hierarchical levels.
- Advantages: Combines star and bus to improve future expansion; easier to maintain and trace faults.
- Disadvantages: Requires a lot of cables; if the central hub fails, the network fails.

5. MESH TOPOLOGY
A node is connected to one or more other nodes.
- Full Mesh: Every device connects to every other device.
- Partial Mesh: Some devices connect only to certain other devices.
- Advantages: Very strong, each connection carries its own load, easy fault tracing, high security and privacy.
- Disadvantages: Difficult installation/configuration, requires lots of wiring, high cabling cost.`,
    homeFun: 'State two advantages and two disadvantages each for Bus, Ring, Star, Tree, and Mesh topologies.',
  },
  {
    id: 'NOTE-Y6-W5',
    yearGroup: 6,
    subjectCode: 'ICT',
    week: 5,
    dateLabel: 'Week 5 — Term 1, 2026/2027',
    aspect: 'Word Processing',
    topic: 'Word Processing',
    walt: ['Explain word processing', 'Identify word processing software', 'State uses, features, advantages and disadvantages'],
    keyVocabulary: ['Word processing', 'software', 'formatting', 'editing', 'document', 'printing'],
    newWords: ['Word wrap', 'Spell checker', 'Mail merge', 'Preview', 'Portrait', 'Landscape', 'Justify'],
    learningObjectives: {
      cognitive: 'Explain word processing and identify its features and uses.',
      affective: 'Appreciate the importance of word processing in creating documents.',
      psychomotor: 'Identify word-processing features and formatting options.',
    },
    takeawayContent: `WORD PROCESSING
Word processing is the process of creating, editing, formatting, saving, and printing documents using a computer.

EXAMPLES OF WORD PROCESSING SOFTWARE
Microsoft Word, Google Docs, WordPad, WordPerfect, OpenOffice, Pages, AbiWord.

USES & FEATURES OF WORD PROCESSING
1. Text Formatting: Adjusting font style, font size, font colour, bold/italic/underline, paragraph alignment (Left, Centre, Right, Justify), line spacing, page margins, and page orientation (Portrait or Landscape).
2. Text Editing: Copy, cut, paste, insert, and delete.
3. Word Wrap: Automatically moves words that extend beyond the right margin to the next line.
4. Spell Checker: Compares typed words with the computer's internal dictionary to find errors.
5. Find and Replace: Searches for a word and replaces it with another throughout a document.
6. Preview: Views how a document will look on paper before printing.
7. Mail Merge: Creates personalised letters from a form document and a list of names and addresses.

ADVANTAGES vs. DISADVANTAGES
- Advantages: Faster and easier to correct mistakes than writing by hand; neat printed copies; easy storage and formatting.
- Disadvantages: Requires a computer/device to view; risk of data loss from malfunction; some symbols/equations harder to type.`,
    homeFun: 'Name four word processing software and mention four uses of word processing.',
  },
  {
    id: 'NOTE-Y6-W6',
    yearGroup: 6,
    subjectCode: 'ICT',
    week: 6,
    dateLabel: 'Week 6 — Term 1, 2026/2027',
    aspect: 'Word Processing',
    topic: 'Microsoft Word Environment',
    walt: ['Meaning of Microsoft Word', 'Parts of the Microsoft Word window'],
    keyVocabulary: ['Microsoft Word', 'Ribbon', 'Toolbar', 'Document', 'Command', 'Ruler', 'Scroll Bar', 'Zoom'],
    newWords: ['Title Bar', 'Menu Bar', 'Document Area', 'Zoom Control'],
    learningObjectives: {
      cognitive: 'Identify and explain the eight main parts of the Microsoft Word window.',
      affective: 'Appreciate the usefulness of Microsoft Word in creating documents.',
      psychomotor: 'Locate and identify parts of the Microsoft Word window.',
    },
    takeawayContent: `MICROSOFT WORD ENVIRONMENT
Microsoft Word is word processing software used to create, edit, format, save, and print documents.

MAIN PARTS OF THE MICROSOFT WORD WINDOW
1. Title Bar: Displays the name of the document and the program.
2. Menu Bar: Contains menus that provide commands for working with a document.
3. Toolbars: Contain buttons and tools used to perform common tasks.
4. Ribbon: Contains groups of commands and tools used to work on a document.
5. Ruler: Helps to set margins and position text.
6. Document Area: The space where text is typed and edited.
7. Scroll Bar: Used to move up, down, left, or right through a document.
8. Zoom Control: Used to increase or decrease the size of the document on screen.`,
    homeFun: 'List and explain four parts of the Microsoft Word environment.',
  },
];
const LOWER_PRIMARY_NOTES: WeeklyLessonNote[] = ([1, 2, 3] as const).flatMap((yr) =>
  Array.from({ length: 10 }, (_, idx) => {
    const wk = idx + 1;
    return {
      id: `NOTE-Y${yr}-W${wk}`,
      yearGroup: yr,
      subjectCode: 'ICT',
      week: wk,
      dateLabel: `Week ${wk} — Term 1, 2026/2027`,
      aspect: 'Foundational ICT',
      topic: `Year ${yr} ICT — Week ${wk} Lesson Topic`,
      walt: [`Identify key ICT concepts for Year ${yr} Week ${wk}`],
      keyVocabulary: ['Computer', 'Keyboard', 'Mouse', 'Monitor'],
      newWords: ['Device', 'Screen'],
      learningObjectives: {
        cognitive: `Recall key Year ${yr} ICT concepts for Week ${wk}.`,
        affective: 'Handle classroom ICT devices safely and respectfully.',
        psychomotor: 'Demonstrate basic mouse and keyboard skills.',
      },
      takeawayContent: `YEAR ${yr} ICT — WEEK ${wk} LESSON NOTE\n\nEnter or customize this week's lesson note inside the Teacher Portal to publish immediately to Year ${yr} students.`,
      homeFun: `Review Week ${wk} ICT vocabulary with a parent or guardian.`,
    };
  })
);

export const ALL_WEEKLY_NOTES: WeeklyLessonNote[] = [
  ...LOWER_PRIMARY_NOTES,
  ...ICT_WEEKLY_NOTES,
];