export interface QuizQuestion {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface QuizSection {
  key: string;
  label: string;
  title: string;
  questions: QuizQuestion[];
}

export const YEAR5_QUIZZES_BY_NOTE: Record<string, QuizSection[]> = {
  'NOTE-Y5-W1': [
    {
      key: 'main',
      label: 'Topic Quiz',
      title: 'Computer System — Mastery Quiz',
      questions: [
        {
          id: 'y5w1-q1',
          prompt: 'What is a computer system?',
          options: [
            'A single monitor used only for watching videos',
            'A system of interconnected components that work together to receive, process, store data, and produce information',
            'A cable that connects a printer to a wall socket',
            'A type of utility software that removes computer viruses',
          ],
          correctIndex: 1,
          explanation: 'A computer system is a system of interconnected components working together to receive data, process it, store it, and produce information.',
        },
        {
          id: 'y5w1-q2',
          prompt: 'Which of the following lists all four parts of a complete computer system?',
          options: [
            'CPU, Memory and related electronic components, Peripheral devices, and Operating system',
            'Monitor, Keyboard, Mouse, and Scanner only',
            'Printer, Flash drive, Power cable, and Desk',
            'Antivirus, Compiler, Interpreter, and Assembler',
          ],
          correctIndex: 0,
          explanation: 'A complete computer system is made up of the CPU, memory and related electronic components, peripheral devices, and an operating system.',
        },
        {
          id: 'y5w1-q3',
          prompt: 'What is the main part of a computer that houses essential internal components such as the CPU and motherboard?',
          options: [
            'Peripheral device',
            'System unit',
            'Flash drive',
            'Scanner',
          ],
          correctIndex: 1,
          explanation: 'The system unit is the main part of a computer containing essential components like the CPU, motherboard, disk drives, memory chips, and power supply unit.',
        },
        {
          id: 'y5w1-q4',
          prompt: 'Which of these components is found inside the system unit?',
          options: [
            'Printer',
            'Scanner',
            'Motherboard and power supply unit',
            'Keyboard',
          ],
          correctIndex: 2,
          explanation: 'Inside the system unit are the CPU, motherboard, disk drives, memory chips, and power supply unit.',
        },
        {
          id: 'y5w1-q5',
          prompt: 'What are computer peripherals?',
          options: [
            'Programs used to translate code into machine language',
            'Devices connected to a computer system to help input data, produce output, or store data',
            'Internal wires inside the power supply unit',
            'Rules written by computer policymakers',
          ],
          correctIndex: 1,
          explanation: 'Computer peripherals are external devices connected to a computer system to input data, produce output, or store data.',
        },
        {
          id: 'y5w1-q6',
          prompt: 'Which of the following is an example of a computer peripheral?',
          options: [
            'Motherboard',
            'Power supply unit',
            'Scanner',
            'Operating system',
          ],
          correctIndex: 2,
          explanation: 'Examples of computer peripherals include Monitor, Printer, Scanner, Keyboard, Mouse, and Flash drive.',
        },
        {
          id: 'y5w1-q7',
          prompt: 'Which pair consists ONLY of computer peripherals?',
          options: [
            'Keyboard and Flash drive',
            'CPU and Memory chips',
            'Motherboard and Operating system',
            'Disk drives and Power supply unit',
          ],
          correctIndex: 0,
          explanation: 'Keyboard and Flash drive are both peripheral devices connected to the computer system.',
        },
        {
          id: 'y5w1-q8',
          prompt: 'What does a computer system produce after receiving, processing, and storing data?',
          options: [
            'Raw electricity',
            'Information',
            'Vacuum tubes',
            'Hardware parts',
          ],
          correctIndex: 1,
          explanation: 'A computer system receives data, processes it, stores it, and produces information.',
        },
      ],
    },
  ],

  'NOTE-Y5-W2': [
    {
      key: 'main',
      label: 'Topic Quiz',
      title: 'Components and Functions of a Computer System — Mastery Quiz',
      questions: [
        {
          id: 'y5w2-q1',
          prompt: 'A complete working computer system comprises which two major components?',
          options: [
            'Monitor and Printer',
            'Hardware and Software',
            'RAM and ROM',
            'Keyboard and Mouse',
          ],
          correctIndex: 1,
          explanation: 'A complete working computer system comprises two major components: Hardware and Software.',
        },
        {
          id: 'y5w2-q2',
          prompt: 'Which of the five major functions of a computer accepts data and instructions?',
          options: [
            'OUTPUT',
            'CONTROL',
            'INPUT',
            'STORAGE',
          ],
          correctIndex: 2,
          explanation: 'INPUT is the function that accepts data and instructions into the computer.',
        },
        {
          id: 'y5w2-q3',
          prompt: 'Which major function communicates processed results as information?',
          options: [
            'PROCESSING',
            'STORAGE',
            'INPUT',
            'OUTPUT',
          ],
          correctIndex: 3,
          explanation: 'OUTPUT communicates the processed results as information.',
        },
        {
          id: 'y5w2-q4',
          prompt: 'Which of the following belongs to the Input unit?',
          options: [
            'Monitor and printer',
            'Keyboard, mouse, and scanner',
            'Hard drive, USB flash drive, and DVD',
            'Control Unit and ALU',
          ],
          correctIndex: 1,
          explanation: 'Keyboard, mouse, and scanner are devices in the Input unit.',
        },
        {
          id: 'y5w2-q5',
          prompt: 'Which group lists ONLY devices from the Storage unit?',
          options: [
            'Hard drive, USB flash drive, CD and DVD',
            'Keyboard, mouse, and monitor',
            'Printer, scanner, and speaker',
            'Control Unit and Arithmetic Logic Unit',
          ],
          correctIndex: 0,
          explanation: 'The Storage unit includes devices such as Hard drive, USB flash drive, CD, and DVD.',
        },
        {
          id: 'y5w2-q6',
          prompt: 'What are the two main parts of the Central Processing Unit (CPU)?',
          options: [
            'RAM and ROM',
            'Hardware and Software',
            'Control Unit (CU) and Arithmetic Logic Unit (ALU)',
            'Input unit and Output unit',
          ],
          correctIndex: 2,
          explanation: 'The CPU consists of the Control Unit (CU) and the Arithmetic Logic Unit (ALU).',
        },
        {
          id: 'y5w2-q7',
          prompt: 'Which part of the CPU retrieves and interprets instructions and controls computer operations?',
          options: [
            'Arithmetic Logic Unit (ALU)',
            'Control Unit (CU)',
            'Random Access Memory (RAM)',
            'USB flash drive',
          ],
          correctIndex: 1,
          explanation: 'The Control Unit (CU) retrieves and interprets instructions and controls the operations of the computer.',
        },
        {
          id: 'y5w2-q8',
          prompt: 'Which part of the CPU performs arithmetic calculations and logical comparisons?',
          options: [
            'Control Unit (CU)',
            'Read-Only Memory (ROM)',
            'Arithmetic Logic Unit (ALU)',
            'Output unit',
          ],
          correctIndex: 2,
          explanation: 'The Arithmetic Logic Unit (ALU) performs arithmetic calculations and logical operations, including comparisons.',
        },
        {
          id: 'y5w2-q9',
          prompt: 'What does ROM stand for, and what happens to its contents when the computer is switched off?',
          options: [
            'Random Access Memory; its contents are lost immediately',
            'Read-Only Memory; its contents are not normally lost when switched off',
            'Read-Only Machine; it stores temporary games only',
            'Rapid Output Memory; it prints documents on paper',
          ],
          correctIndex: 1,
          explanation: 'ROM stands for Read-Only Memory. It holds startup/control instructions and its contents are not normally lost when switched off.',
        },
        {
          id: 'y5w2-q10',
          prompt: 'Why is Random Access Memory (RAM) described as temporary memory?',
          options: [
            'Because it is stored on a CD or DVD',
            'Because it only works when the printer is turned on',
            'Because it stores programs and data currently being used, and its contents are lost when switched off',
            'Because it permanently holds startup instructions',
          ],
          correctIndex: 2,
          explanation: 'RAM stores programs and data currently being used and is temporary memory, meaning its contents are lost when the computer is switched off.',
        },
      ],
    },
  ],

  'NOTE-Y5-W3': [
    {
      key: 'main',
      label: 'Topic Quiz',
      title: 'Computer System Software — Mastery Quiz',
      questions: [
        {
          id: 'y5w3-q1',
          prompt: 'What is system software?',
          options: [
            'Physical parts of a computer that can be touched',
            'Software that controls and manages the operations of a computer system',
            'A person who writes computer policies',
            'A hardware device used for printing pictures',
          ],
          correctIndex: 1,
          explanation: 'System software is a type of software that controls and manages the operations of a computer system.',
        },
        {
          id: 'y5w3-q2',
          prompt: 'Which of the following lists the three main types of system software?',
          options: [
            'Operating Systems, Utility Software, and Translators',
            'Input, Output, and Storage',
            'Analogue, Digital, and Hybrid',
            'Supercomputers, Mainframes, and Microcomputers',
          ],
          correctIndex: 0,
          explanation: 'The three types of system software are Operating Systems, Utility Software, and Translators.',
        },
        {
          id: 'y5w3-q3',
          prompt: 'Which type of system software manages the computer hardware and other programs?',
          options: [
            'Utility Software',
            'Operating System',
            'Assembler',
            'Antivirus Software',
          ],
          correctIndex: 1,
          explanation: 'An Operating System manages the hardware and other programs on the computer.',
        },
        {
          id: 'y5w3-q4',
          prompt: 'Which of the following is an example of an Operating System?',
          options: [
            'Microsoft Windows, Linux, or UNIX',
            'Compiler or Interpreter',
            'Antivirus or Backup software',
            'Keyboard or Scanner',
          ],
          correctIndex: 0,
          explanation: 'Microsoft Windows, Linux, and UNIX are examples of Operating Systems.',
        },
        {
          id: 'y5w3-q5',
          prompt: 'What is the main role of Utility Software?',
          options: [
            'To convert programming languages into machine code',
            'To maintain, protect, and manage a computer system',
            'To supply electrical power to the motherboard',
            'To measure vehicle speed',
          ],
          correctIndex: 1,
          explanation: 'Utility software helps to maintain, protect, and manage a computer system.',
        },
        {
          id: 'y5w3-q6',
          prompt: 'Which of these is an example of Utility Software?',
          options: [
            'Linux',
            'Compiler',
            'Antivirus software and Backup software',
            'UNIX',
          ],
          correctIndex: 2,
          explanation: 'Antivirus software, Backup software, and File management software are examples of Utility Software.',
        },
        {
          id: 'y5w3-q7',
          prompt: 'What do Translators do in a computer system?',
          options: [
            'They back up deleted photos to a flash drive',
            'They convert programs written in programming languages into a form the computer can understand',
            'They clean dust from inside the system unit',
            'They connect the monitor to the keyboard',
          ],
          correctIndex: 1,
          explanation: 'Translators convert programs written in programming languages into a form the computer can understand.',
        },
        {
          id: 'y5w3-q8',
          prompt: 'Which three programs are examples of Translators?',
          options: [
            'Windows, Linux, and UNIX',
            'Compiler, Interpreter, and Assembler',
            'Antivirus, Backup, and File management',
            'CPU, RAM, and ROM',
          ],
          correctIndex: 1,
          explanation: 'Compiler, Interpreter, and Assembler are the three examples of Translators.',
        },
      ],
    },
  ],

  'NOTE-Y5-W4': [
    {
      key: 'main',
      label: 'Topic Quiz',
      title: 'Computer Users — Mastery Quiz',
      questions: [
        {
          id: 'y5w4-q1',
          prompt: 'Who is a computer user?',
          options: [
            'A machine that processes binary digits',
            'A person who uses a computer to perform tasks',
            'A software tool that removes viruses',
            'An electronic chip inside the system unit',
          ],
          correctIndex: 1,
          explanation: 'A computer user is a person who uses a computer to perform tasks.',
        },
        {
          id: 'y5w4-q2',
          prompt: 'What is the main duty of a Computer Programmer?',
          options: [
            'Writes and tests computer programs',
            'Makes national policies for computer imports',
            'Repairs broken power cables only',
            'Cleans computer screens in the lab',
          ],
          correctIndex: 0,
          explanation: 'A Computer Programmer is a computer user who writes and tests computer programs.',
        },
        {
          id: 'y5w4-q3',
          prompt: 'Which computer user operates and monitors a computer system?',
          options: [
            'Policymaker',
            'Computer Operator',
            'Application Programmer',
            'Hardware Engineer',
          ],
          correctIndex: 1,
          explanation: 'A Computer Operator operates and monitors a computer system.',
        },
        {
          id: 'y5w4-q4',
          prompt: 'What is the role of a Policymaker in computing?',
          options: [
            'Writes game code in Python',
            'Makes policies that guide the use and development of computer systems',
            'Installs operating systems on classroom laptops',
            'Prints exam papers for students',
          ],
          correctIndex: 1,
          explanation: 'A Policymaker makes policies that guide the use and development of computer systems.',
        },
        {
          id: 'y5w4-q5',
          prompt: 'Which type of programmer installs, customizes, and maintains the operating system?',
          options: [
            'Application Programmer',
            'Computer Operator',
            'System Programmer',
            'Policymaker',
          ],
          correctIndex: 2,
          explanation: 'A System Programmer installs, customizes, and maintains the operating system.',
        },
        {
          id: 'y5w4-q6',
          prompt: 'What does an Application Programmer do?',
          options: [
            'Designs and tests program logic, and codes programs',
            'Maintains only the operating system kernel',
            'Sets school rules for ICT labs',
            'Monitors electricity voltage in the server room',
          ],
          correctIndex: 0,
          explanation: 'An Application Programmer designs and tests program logic, and codes programs.',
        },
      ],
    },
  ],

  'NOTE-Y5-W5': [
    {
      key: 'main',
      label: 'Topic Quiz',
      title: 'Classification of Computers by Type — Mastery Quiz',
      questions: [
        {
          id: 'y5w5-q1',
          prompt: 'What are the three main types of computers when classified by type?',
          options: [
            'Supercomputer, Mainframe, and Microcomputer',
            'Analogue, Digital, and Hybrid computers',
            'General-purpose, Special-purpose, and Portable computers',
            'Input, Output, and Storage computers',
          ],
          correctIndex: 1,
          explanation: 'Computers are classified by type into Analogue, Digital, and Hybrid computers.',
        },
        {
          id: 'y5w5-q2',
          prompt: 'What kind of data does an Analogue computer process?',
          options: [
            'Binary digits 0 and 1 only',
            'Continuous data such as temperature, speed, and pressure',
            'Text documents and spreadsheets only',
            'Scanned photographs only',
          ],
          correctIndex: 1,
          explanation: 'An Analogue computer processes continuous data such as temperature, speed, and pressure.',
        },
        {
          id: 'y5w5-q3',
          prompt: 'Which of the following are examples of Analogue computers?',
          options: [
            'Smartphone and Laptop',
            'Analogue thermometer and Automobile speedometer',
            'Hospital monitoring system and Petrol pump',
            'Desktop computer and Tablet',
          ],
          correctIndex: 1,
          explanation: 'Analogue thermometer and Automobile speedometer are examples of Analogue computers.',
        },
        {
          id: 'y5w5-q4',
          prompt: 'How does a Digital computer represent and process data?',
          options: [
            'Using continuous physical waves',
            'Using numbers and symbols represented by binary digits 0 and 1',
            'Using liquid mercury levels',
            'Using mechanical gears only',
          ],
          correctIndex: 1,
          explanation: 'A Digital computer processes data using numbers and symbols and represents data using binary digits, 0 and 1.',
        },
        {
          id: 'y5w5-q5',
          prompt: 'Which of the following is an example of a Digital computer?',
          options: [
            'Automobile speedometer',
            'Analogue thermometer',
            'Desktop computer, Laptop, or Smartphone',
            'Petrol pump gauge',
          ],
          correctIndex: 2,
          explanation: 'Desktop computers, Laptops, and Smartphones are examples of Digital computers.',
        },
        {
          id: 'y5w5-q6',
          prompt: 'What is a Hybrid computer?',
          options: [
            'A computer that runs without electricity',
            'A computer that combines the features of analogue and digital computers',
            'A computer used only in primary schools',
            'A computer that has no memory chips',
          ],
          correctIndex: 1,
          explanation: 'A Hybrid computer combines the features of both analogue and digital computers.',
        },
        {
          id: 'y5w5-q7',
          prompt: 'Which group gives examples of Hybrid computers?',
          options: [
            'Hospital monitoring systems, Petrol pump systems, and Industrial control systems',
            'Laptop, Smartphone, and Tablet',
            'Analogue thermometer and Speedometer',
            'Keyboard, Mouse, and Scanner',
          ],
          correctIndex: 0,
          explanation: 'Hospital monitoring systems, Petrol pump systems, and Industrial control systems are examples of Hybrid computers.',
        },
      ],
    },
  ],

  'NOTE-Y5-W6': [
    {
      key: 'main',
      label: 'Topic Quiz',
      title: 'Classification of Computers by Size — Mastery Quiz',
      questions: [
        {
          id: 'y5w6-q1',
          prompt: 'Which four groups classify computers according to size?',
          options: [
            'Analogue, Digital, Hybrid, and Quantum',
            'Supercomputer, Mainframe Computer, Minicomputer, and Microcomputer',
            '1st, 2nd, 3rd, and 4th Generation',
            'Input, Output, Storage, and Processing',
          ],
          correctIndex: 1,
          explanation: 'By size, computers are classified into Supercomputer, Mainframe Computer, Minicomputer, and Microcomputer.',
        },
        {
          id: 'y5w6-q2',
          prompt: 'Which type of computer is the most powerful and processes huge amounts of data at very high speed?',
          options: [
            'Microcomputer',
            'Minicomputer',
            'Supercomputer',
            'Desktop computer',
          ],
          correctIndex: 2,
          explanation: 'A Supercomputer is a very powerful computer that processes large amounts of data at very high speed.',
        },
        {
          id: 'y5w6-q3',
          prompt: 'What are Supercomputers commonly used for, and what is one example?',
          options: [
            'Typing class notes; example: Tablet',
            'Weather forecasting and scientific research; example: Fugaku',
            'Playing simple card games; example: PDP-11',
            'Measuring car speed; example: Speedometer',
          ],
          correctIndex: 1,
          explanation: 'Supercomputers are used for weather forecasting and scientific research, and Fugaku is a well-known example.',
        },
        {
          id: 'y5w6-q4',
          prompt: 'Where are Mainframe computers typically used?',
          options: [
            'In banks and large organisations to support many users at the same time',
            'Inside digital wristwatches',
            'Only by a single student at home',
            'Inside traffic lights',
          ],
          correctIndex: 0,
          explanation: 'Mainframe computers are large computers that process huge amounts of data and support many users simultaneously in banks and large organisations.',
        },
        {
          id: 'y5w6-q5',
          prompt: 'Which of the following is an example of a Mainframe computer?',
          options: [
            'Fugaku',
            'IBM mainframe computers',
            'PDP-11',
            'Smartphone',
          ],
          correctIndex: 1,
          explanation: 'IBM mainframe computers are examples of Mainframe computers.',
        },
        {
          id: 'y5w6-q6',
          prompt: 'Which computer is medium-sized and can support several users, with PDP-11 as an example?',
          options: [
            'Supercomputer',
            'Mainframe Computer',
            'Minicomputer',
            'Microcomputer',
          ],
          correctIndex: 2,
          explanation: 'A Minicomputer is a medium-sized computer that can support several users, such as the PDP-11.',
        },
        {
          id: 'y5w6-q7',
          prompt: 'Which class of computer is small and designed mainly for individual use?',
          options: [
            'Supercomputer',
            'Mainframe Computer',
            'Minicomputer',
            'Microcomputer',
          ],
          correctIndex: 3,
          explanation: 'A Microcomputer is a small computer designed mainly for individual use.',
        },
        {
          id: 'y5w6-q8',
          prompt: 'Which of these lists ONLY examples of Microcomputers?',
          options: [
            'Desktop, Laptop, and Tablet',
            'Fugaku and IBM mainframe',
            'PDP-11 and Fugaku',
            'IBM mainframe and PDP-11',
          ],
          correctIndex: 0,
          explanation: 'Desktop, Laptop, and Tablet are all examples of Microcomputers.',
        },
      ],
    },
  ],

  'NOTE-Y5-W7': [
    {
      key: 'gen-1',
      label: '1st Generation',
      title: '1st Generation Computers (1940–1956) — Quiz',
      questions: [
        {
          id: 'y5w7-g1-q1',
          prompt: 'What period covers First-Generation computers?',
          options: [
            '1940–1956',
            '1956–1963',
            '1965–1971',
            '1971–1980',
          ],
          correctIndex: 0,
          explanation: 'First-Generation computers existed from 1940 to 1956.',
        },
        {
          id: 'y5w7-g1-q2',
          prompt: 'Which main electronic component did First-Generation computers use?',
          options: [
            'Transistors',
            'Vacuum tubes',
            'Integrated Circuits (ICs)',
            'Microprocessors',
          ],
          correctIndex: 1,
          explanation: 'First-Generation computers used vacuum tubes.',
        },
        {
          id: 'y5w7-g1-q3',
          prompt: 'Which of the following is an example of a First-Generation computer?',
          options: [
            'IBM 1401',
            'IBM System/360',
            'ENIAC',
            'IBM PC',
          ],
          correctIndex: 2,
          explanation: 'ENIAC is a famous example of a First-Generation computer.',
        },
        {
          id: 'y5w7-g1-q4',
          prompt: 'How did First-Generation computers behave in terms of heat and electricity?',
          options: [
            'They generated very little heat and used almost no electricity',
            'They generated much heat and used lots of electricity',
            'They ran on small solar batteries',
            'They never overheated',
          ],
          correctIndex: 1,
          explanation: 'First-Generation computers generated much heat and used lots of electricity.',
        },
        {
          id: 'y5w7-g1-q5',
          prompt: 'Which statement accurately describes the size, cost, and reliability of First-Generation computers?',
          options: [
            'Small, cheap, and super fast',
            'Very large, expensive, slower, and less reliable',
            'Pocket-sized and highly reliable',
            'Medium-sized and maintenance-free',
          ],
          correctIndex: 1,
          explanation: 'First-Generation computers were very large, expensive, slower, and less reliable.',
        },
      ],
    },
    {
      key: 'gen-2',
      label: '2nd Generation',
      title: '2nd Generation Computers (1956–1963) — Quiz',
      questions: [
        {
          id: 'y5w7-g2-q1',
          prompt: 'What period covers Second-Generation computers?',
          options: [
            '1940–1956',
            '1956–1963',
            '1965–1971',
            '1982–Date',
          ],
          correctIndex: 1,
          explanation: 'Second-Generation computers existed from 1956 to 1963.',
        },
        {
          id: 'y5w7-g2-q2',
          prompt: 'Which component replaced vacuum tubes in Second-Generation computers?',
          options: [
            'Transistors',
            'Integrated Circuits',
            'VLSI chips',
            'Artificial Intelligence',
          ],
          correctIndex: 0,
          explanation: 'Second-Generation computers used transistors instead of vacuum tubes.',
        },
        {
          id: 'y5w7-g2-q3',
          prompt: 'Which computer is an example of a Second-Generation computer?',
          options: [
            'ENIAC',
            'IBM 1401',
            'IBM System/360',
            'Voice assistant',
          ],
          correctIndex: 1,
          explanation: 'IBM 1401 is an example of a Second-Generation computer.',
        },
        {
          id: 'y5w7-g2-q4',
          prompt: 'How did Second-Generation computers compare to First-Generation computers in heat and electricity?',
          options: [
            'They generated more heat and used more electricity',
            'They generated less heat and used less electricity',
            'They used vacuum tubes that required extra cooling',
            'There was no difference in heat or electricity',
          ],
          correctIndex: 1,
          explanation: 'Second-Generation computers generated less heat and used less electricity than First-Generation computers.',
        },
        {
          id: 'y5w7-g2-q5',
          prompt: 'Which of these is a true feature of Second-Generation computers?',
          options: [
            'They were larger and slower than First-Generation computers',
            'They were smaller, more reliable, and faster than First-Generation computers',
            'They introduced voice assistants and robots',
            'They used VLSI microprocessors',
          ],
          correctIndex: 1,
          explanation: 'Second-Generation computers were smaller, more reliable, generated less heat, used less electricity, and were faster than First-Generation computers.',
        },
      ],
    },
    {
      key: 'gen-3',
      label: '3rd Generation',
      title: '3rd Generation Computers (1965–1971) — Quiz',
      questions: [
        {
          id: 'y5w7-g3-q1',
          prompt: 'What period covers Third-Generation computers?',
          options: [
            '1940–1956',
            '1956–1963',
            '1965–1971',
            '1971–1980',
          ],
          correctIndex: 2,
          explanation: 'Third-Generation computers existed from 1965 to 1971.',
        },
        {
          id: 'y5w7-g3-q2',
          prompt: 'What key technology powered Third-Generation computers?',
          options: [
            'Vacuum tubes',
            'Transistors',
            'Integrated Circuits (ICs)',
            'Artificial Intelligence',
          ],
          correctIndex: 2,
          explanation: 'Third-Generation computers used Integrated Circuits (ICs).',
        },
        {
          id: 'y5w7-g3-q3',
          prompt: 'Which computer is an example of a Third-Generation computer?',
          options: [
            'ENIAC',
            'IBM 1401',
            'IBM System/360',
            'IBM PC',
          ],
          correctIndex: 2,
          explanation: 'IBM System/360 is an example of a Third-Generation computer.',
        },
        {
          id: 'y5w7-g3-q4',
          prompt: 'What happened to maintenance and operating costs in Third-Generation computers?',
          options: [
            'They required less maintenance and were less expensive to operate',
            'They required constant vacuum tube replacement',
            'They were more expensive to operate than 1st Generation',
            'They could not be maintained at all',
          ],
          correctIndex: 0,
          explanation: 'Third-Generation computers required less maintenance and were less expensive to operate.',
        },
        {
          id: 'y5w7-g3-q5',
          prompt: 'Which combination of features describes Third-Generation computers?',
          options: [
            'Larger, slower, and less reliable',
            'Smaller, faster, more reliable, required less maintenance, and less expensive to operate',
            'Powered by vacuum tubes and magnetic drums only',
            'Used solely for weather forecasting',
          ],
          correctIndex: 1,
          explanation: 'Third-Generation computers were smaller, faster, more reliable, required less maintenance, and were less expensive to operate.',
        },
      ],
    },
    {
      key: 'gen-4',
      label: '4th Generation',
      title: '4th Generation Computers (1971–1980) — Quiz',
      questions: [
        {
          id: 'y5w7-g4-q1',
          prompt: 'What period covers Fourth-Generation computers in our lesson notes?',
          options: [
            '1956–1963',
            '1965–1971',
            '1971–1980',
            '1982–Date',
          ],
          correctIndex: 2,
          explanation: 'Fourth-Generation computers cover the period 1971–1980.',
        },
        {
          id: 'y5w7-g4-q2',
          prompt: 'Which two technologies did Fourth-Generation computers use?',
          options: [
            'Vacuum tubes and punch cards',
            'Microprocessors and VLSI (Very Large Scale Integration)',
            'Transistors and magnetic tape',
            'Steam engines and gears',
          ],
          correctIndex: 1,
          explanation: 'Fourth-Generation computers used microprocessors and VLSI (Very Large Scale Integration) technology.',
        },
        {
          id: 'y5w7-g4-q3',
          prompt: 'What does VLSI stand for?',
          options: [
            'Very Low Speed Internet',
            'Very Large Scale Integration',
            'Virtual Logic System Input',
            'Visual Light Screen Interface',
          ],
          correctIndex: 1,
          explanation: 'VLSI stands for Very Large Scale Integration.',
        },
        {
          id: 'y5w7-g4-q4',
          prompt: 'Which computer is given as an example of a Fourth-Generation computer?',
          options: [
            'ENIAC',
            'IBM 1401',
            'IBM PC',
            'IBM System/360',
          ],
          correctIndex: 2,
          explanation: 'IBM PC is an example of a Fourth-Generation computer.',
        },
        {
          id: 'y5w7-g4-q5',
          prompt: 'What major type of computer developed directly from Fourth-Generation technology?',
          options: [
            'Personal computers',
            'Room-sized vacuum tube calculators',
            'Analogue speedometers',
            'Mechanical typewriters',
          ],
          correctIndex: 0,
          explanation: 'Fourth-Generation computers led to the development of personal computers.',
        },
        {
          id: 'y5w7-g4-q6',
          prompt: 'Which set of features belongs to Fourth-Generation computers?',
          options: [
            'Smaller in size, faster, more reliable, and less expensive',
            'Huge in size, generated much heat, and unreliable',
            'Powered by vacuum tubes and high electricity',
            'Unable to run personal software',
          ],
          correctIndex: 0,
          explanation: 'Fourth-Generation computers were smaller in size, faster, more reliable, less expensive, and led to personal computers.',
        },
      ],
    },
    {
      key: 'gen-5',
      label: '5th Generation',
      title: '5th Generation Computers (1982–Date) — Quiz',
      questions: [
        {
          id: 'y5w7-g5-q1',
          prompt: 'What period covers Fifth-Generation computers?',
          options: [
            '1940–1956',
            '1965–1971',
            '1971–1980',
            '1982–Date',
          ],
          correctIndex: 3,
          explanation: 'Fifth-Generation computers cover 1982–Date.',
        },
        {
          id: 'y5w7-g5-q2',
          prompt: 'Fifth-Generation computers are based on which advanced technologies?',
          options: [
            'Vacuum tubes and relays',
            'Artificial Intelligence (AI) and advanced microprocessor technology',
            'Transistors and paper tape',
            'Analogue dials and springs',
          ],
          correctIndex: 1,
          explanation: 'Fifth-Generation computers are based on Artificial Intelligence (AI) and advanced microprocessor / integrated-circuit technology.',
        },
        {
          id: 'y5w7-g5-q3',
          prompt: 'Which of the following are examples of Fifth-Generation computer systems?',
          options: [
            'ENIAC and IBM 1401',
            'Voice assistants and robots',
            'Analogue thermometers and speedometers',
            'PDP-11 and IBM System/360',
          ],
          correctIndex: 1,
          explanation: 'Voice assistants and robots are examples of Fifth-Generation computers.',
        },
        {
          id: 'y5w7-g5-q4',
          prompt: 'Which human-like communication feature do Fifth-Generation computers support?',
          options: [
            'Natural language processing',
            'Morse code telegraphy only',
            'Punch-card reading only',
            'Vacuum-tube switching',
          ],
          correctIndex: 0,
          explanation: 'Fifth-Generation computers support Artificial Intelligence (AI) and natural language processing.',
        },
        {
          id: 'y5w7-g5-q5',
          prompt: 'How do Fifth-Generation computers compare to earlier generations in speed and capability?',
          options: [
            'They are slower than 2nd Generation computers',
            'They can perform complex tasks and are faster and more powerful than earlier generations',
            'They can only add single-digit numbers',
            'They require an entire building to operate',
          ],
          correctIndex: 1,
          explanation: 'Fifth-Generation computers can perform complex tasks and are faster and more powerful than earlier generations.',
        },
      ],
    },
  ],

  'NOTE-Y5-W8': [
    {
      key: 'main',
      label: 'Topic Quiz',
      title: 'Classification of Computers by Purpose — Mastery Quiz',
      questions: [
        {
          id: 'y5w10-q1',
          prompt: 'Into how many main groups are computers classified by purpose?',
          options: [
            'Two main groups: General-Purpose and Special-Purpose computers',
            'Three main groups: Analogue, Digital, and Hybrid computers',
            'Four main groups: Super, Mainframe, Mini, and Micro',
            'Five main groups: 1st through 5th Generation',
          ],
          correctIndex: 0,
          explanation: 'By purpose, computers are classified into two main groups: General-Purpose Computers and Special-Purpose Computers.',
        },
        {
          id: 'y5w10-q2',
          prompt: 'What is a General-Purpose computer designed to do?',
          options: [
            'Perform only one fixed task',
            'Perform many different tasks',
            'Dispense fuel at a petrol station only',
            'Control street traffic lights only',
          ],
          correctIndex: 1,
          explanation: 'General-Purpose Computers are designed to perform many different tasks.',
        },
        {
          id: 'y5w10-q3',
          prompt: 'Which of the following lists ONLY examples of General-Purpose computers?',
          options: [
            'Desktop computers, Laptop computers, and Tablet computers',
            'ATM machines, Digital clocks, and Petrol pumps',
            'Traffic-control systems and Digital clocks',
            'Petrol pumps and ATM machines',
          ],
          correctIndex: 0,
          explanation: 'Desktop computers, Laptop computers, and Tablet computers are examples of General-Purpose computers.',
        },
        {
          id: 'y5w10-q4',
          prompt: 'What is a Special-Purpose computer designed to do?',
          options: [
            'Run thousands of unrelated office and gaming apps',
            'Perform a single particular task',
            'Replace all laptops and tablets in schools',
            'Translate programming languages',
          ],
          correctIndex: 1,
          explanation: 'Special-Purpose Computers are designed to perform a single particular task.',
        },
        {
          id: 'y5w10-q5',
          prompt: 'Which of the following is an example of a Special-Purpose computer?',
          options: [
            'Laptop computer',
            'Tablet computer',
            'ATM machine or Digital clock',
            'Desktop computer',
          ],
          correctIndex: 2,
          explanation: 'ATM machines, Digital clocks, Petrol pumps, and Traffic-control systems are examples of Special-Purpose computers.',
        },
        {
          id: 'y5w10-q6',
          prompt: 'Why are petrol pumps and traffic-control systems classified as Special-Purpose computers?',
          options: [
            'Because students use them to type essays',
            'Because each is built to perform one specific dedicated task',
            'Because they are supercomputers',
            'Because they use vacuum tubes',
          ],
          correctIndex: 1,
          explanation: 'Petrol pumps and traffic-control systems each perform a single particular task, making them Special-Purpose computers.',
        },
      ],
    },
  ],
};
