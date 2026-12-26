const COURSE_DATA = {
  COPC: {
    1: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA022", name: "Calculus for Engineers", credits: 3.5 }
    ],
    2: [
      { code: "UPH013", name: "Physics", credits: 4.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UES102", name: "Manufacturing Processes", credits: 3 },
      { code: "UMA023", name: "Differential Equations and Linear Algebra", credits: 3.5 }
    ],
    3: [
      { code: "UCS303", name: "Operating System", credits: 4 },
      { code: "UTA018", name: "Object Oriented Programming", credits: 4 },
      { code: "UCS301", name: "Data Structures", credits: 4 },
      { code: "UCS405", name: "Discrete Mathematical Structures", credits: 3.5 },
      { code: "UTA016", name: "Engineering Design Project", credits: 3 },
      { code: "UMA021", name: "Numerical Linear Algebra", credits: 4 },
      { code: "UHU052", name: "The Evolutionary Basis of Human Behaviour for Engineers", credits: 1 },
      { code: "UCS320", name: "Introduction to Sustainable Green Computing", credits: 1 }
    ],
    4: [
      { code: "UCS415", name: "Design and Analysis of Algorithms", credits: 4 },
      { code: "UCS310", name: "Database Management Systems", credits: 4 },
      { code: "UCS414", name: "Computer Networks", credits: 4 },
      { code: "UCS321", name: "AI for Engineers", credits: 3 },
      { code: "UMA401", name: "Probability and Statistics", credits: 4 },
      { code: "UTA024", name: "Engineering Design Project II", credits: 3 },
      { code: "UTD003", name: "Aptitude Skills Building", credits: 2 }
    ],
    5: [
      { code: "UML501", name: "Machine Learning", credits: 4 },
      { code: "UCS420", name: "Cognitive Computing", credits: 3 },
      { code: "UCS553", name: "Enterprise Web Application", credits: 4 },
      { code: "UCS503", name: "Software Engineering", credits: 4 },
      { code: "UCS510", name: "Computer Architecture and Organization", credits: 3 },
      { code: "PEC1", name: "Elective-I", credits: 3 },
      { code: "OEC1", name: "Generic Elective", credits: 2 },
      { code: "UCS421", name: "Ethics and Risk Mitigation in AI", credits: 3 }
    ],
    6: [
      { code: "UCS701", name: "Theory of Computation", credits: 3.5 },
      { code: "UMA071", name: "Numerical Optimization", credits: 4 },
      { code: "UCS619", name: "Quantum Computing", credits: 4 },
      { code: "UTA025", name: "Innovation and Entrepreneurship", credits: 3 },
      { code: "PEC2", name: "Elective-II", credits: 3 },
      { code: "PEC3", name: "Elective-III", credits: 3 },
      { code: "UCS797", name: "Capstone Project - Starts", credits: 0, excludeFromGpa: true },
      { code: "UCS623", name: "Multi-Modal Intelligent Systems", credits: 3 }
    ],
    7: [
      { code: "UCS802", name: "Compiler Construction", credits: 4 },
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "UCS714", name: "Agentic AI", credits: 3 },
      { code: "PEC4", name: "Elective-IV", credits: 3 },
      { code: "UCS797", name: "Capstone Project", credits: 8 }
    ],
    8: [
      { code: "UCS813", name: "Social Network Analysis", credits: 3 },
      { code: "UCS806", name: "Ethical Hacking", credits: 4 },
      { code: "UCS899", name: "Project", credits: 8 }
    ]
  },

  COE: {
    1: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA022", name: "Calculus for Engineers", credits: 3.5 }
    ],
    2: [
      { code: "UPH013", name: "Physics", credits: 4.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UES102", name: "Manufacturing Processes", credits: 3 },
      { code: "UMA023", name: "Differential Equations and Linear Algebra", credits: 3.5 }
    ],
    3: [
      { code: "UCS303", name: "Operating System", credits: 4 },
      { code: "UTA018", name: "Object Oriented Programming", credits: 4 },
      { code: "UCS301", name: "Data Structures", credits: 4 },
      { code: "UCS405", name: "Discrete Mathematical Structures", credits: 3.5 },
      { code: "UTA016", name: "Engineering Design Project I", credits: 3 },
      { code: "UMA021", name: "Numerical Linear Algebra", credits: 4 },
      { code: "UCS320", name: "Introduction to Sustainable Green Computing", credits: 1 },
      { code: "UHU052", name: "The Evolutionary Basis of Human Behaviour for Engineers", credits: 1 }
    ],
    4: [
      { code: "UCS415", name: "Design and Analysis of Algorithms", credits: 4 },
      { code: "UCS310", name: "Database Management Systems", credits: 4 },
      { code: "UCS414", name: "Computer Networks", credits: 4 },
      { code: "UCS321", name: "AI for Engineers", credits: 3 },
      { code: "UMA401", name: "Probability and Statistics", credits: 4 },
      { code: "UTA024", name: "Engineering Design Project II", credits: 3 },
      { code: "UTD003", name: "Aptitude Skills Building", credits: 2 }
    ],
    5: [
      { code: "UCS503", name: "Software Engineering", credits: 4 },
      { code: "UCS510", name: "Computer Architecture and Organization", credits: 3 },
      { code: "UML501", name: "Machine Learning", credits: 4 },
      { code: "UCS615", name: "Image Processing", credits: 4 },
      { code: "PEC1", name: "Elective-I", credits: 3 },
      { code: "OEC1", name: "Generic Elective", credits: 2 }
    ],
    6: [
      { code: "UCS701", name: "Theory of Computation", credits: 3.5 },
      { code: "UCS617", name: "Microprocessor-Based Systems Design", credits: 4 },
      { code: "UMA035", name: "Optimization Techniques", credits: 4 },
      { code: "PEC2", name: "Elective-II", credits: 3 },
      { code: "PEC3", name: "Elective-III", credits: 3 },
      { code: "UTA025", name: "Innovation and Entrepreneurship", credits: 3 },
      { code: "UCS797", name: "Capstone Project Starts", credits: 0, excludeFromGpa: true }
    ],
    7: [
      { code: "UCS704", name: "Embedded Systems Design", credits: 3 },
      { code: "UCS802", name: "Compiler Construction", credits: 4 },
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "PEC4", name: "Elective-IV", credits: 3 },
      { code: "UCS794", name: "Capstone Project", credits: 8 }
    ],
    8: [
      { code: "UCS813", name: "Social Network Analysis", credits: 3 },
      { code: "UCS806", name: "Ethical Hacking", credits: 4 },
      { code: "UCS890", name: "Capstone Project II", credits: 8 }
    ]
  },

  EEC: {
    1: [
      { code: "UPH013", name: "Physics", credits: 4.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UES102", name: "Manufacturing Processes", credits: 3 },
      { code: "UMA022", name: "Calculus for Engineers", credits: 3.5 },
      { code: "BOOTCAMP", name: "Boot Camp", credits: 1 }
    ],
    2: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA023", name: "Differential Equations and Linear Algebra", credits: 3.5 }
    ],
    3: [
      { code: "UMA301", name: "Discrete Mathematical Structures", credits: 3.5 },
      { code: "ULC301", name: "Data Structures", credits: 4 },
      { code: "ULC302", name: "Introduction to Network Theory", credits: 3.5 },
      { code: "UES301", name: "Analog Circuits", credits: 3 },
      { code: "UCS321", name: "AI for Engineers", credits: 3 },
      { code: "UTA030", name: "Engineering Design Project (Buggy)", credits: 3 },
      { code: "UTD003", name: "Aptitude Skills Building", credits: 2 }
    ],
    4: [
      { code: "ULC403", name: "Design and Analysis of Algorithms", credits: 4 },
      { code: "ULC404", name: "Operating Systems", credits: 4 },
      { code: "UCS421", name: "Ethics and Risk Mitigation in AI for Engineers", credits: 3 },
      { code: "UMA028", name: "Mathematics for Data Science", credits: 4 },
      { code: "UTA018", name: "Object Oriented Programming", credits: 4 },
      { code: "UEE413", name: "Electric Machinery", credits: 4.5 },
      { code: "ULC405", name: "Principles of Power System Engineering", credits: 3.5 },
      { code: "UHU052", name: "The Evolutionary Basis of Human Behaviour for Engineers", credits: 1 }
    ],
    5: [
      { code: "ULC501", name: "Data Base Management Systems", credits: 4 },
      { code: "ULC502", name: "Computer Networks", credits: 4 },
      { code: "UEE508", name: "Linear Control Systems", credits: 4.5 },
      { code: "UEE512", name: "Power Converters and Drives", credits: 4.5 },
      { code: "ULC303", name: "Computer Architecture and Organization", credits: 3 },
      { code: "ULC601", name: "Machine Learning Techniques", credits: 4 },
      { code: "PEC1", name: "Elective-I", credits: 3 }
    ],
    6: [
      { code: "UEE511", name: "Embedded Systems Design and IoT", credits: 4 },
      { code: "ULC602", name: "Digital Measurement and Protection", credits: 4 },
      { code: "UMA601", name: "Mathematics for Signal Processing", credits: 3.5 },
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "PEC2", name: "Elective-II", credits: 3 },
      { code: "PEC3", name: "Elective-III", credits: 3 },
      { code: "UCSXXX", name: "Domain Specific Applications for Engineering Graduates", credits: 3 },
      { code: "ULC691", name: "Capstone Project (Starts)", credits: 0, excludeFromGpa: true }
    ],
    7: [
      { code: "ULC703", name: "Theory of Computation", credits: 3.5 },
      { code: "ULC603", name: "Electric Vehicle and Real Time Systems", credits: 4 },
      { code: "UTA025", name: "Innovation and Entrepreneurship", credits: 3 },
      { code: "PEC4", name: "Elective-IV", credits: 3 },
      { code: "OEC1", name: "Generic Elective", credits: 2 },
      { code: "ULC691", name: "Capstone Project", credits: 8 }
    ],
    8: [
      { code: "ULCXXX", name: "Social Network Analysis", credits: 4 },
      { code: "ULC701", name: "Smart Electric Grid and Energy Management", credits: 3 },
      { code: "ULC891", name: "Project Semester", credits: 15 }
    ]
  },

  EE: {
    1: [
      { code: "UPH013", name: "Physics", credits: 4.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UMA022", name: "Calculus for Engineers", credits: 3.5 },
      { code: "UES102", name: "Manufacturing Processes", credits: 3 },
      { code: "UTA032", name: "Boot Camp", credits: 1 }
    ],
    2: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA023", name: "Differential Equations and Linear Algebra", credits: 3.5 }
    ],
    3: [
      { code: "UMA028", name: "Mathematics for Data Science", credits: 4 },
      { code: "UEE307", name: "Transmission and Distribution of Electric Power", credits: 2.5 },
      { code: "UEE301", name: "Direct Current Machines and Transformers", credits: 4.5 },
      { code: "UES302", name: "Introduction to Measurement Systems", credits: 3 },
      { code: "UTA030", name: "Engineering Design Project (Buggy)", credits: 3 },
      { code: "UTD003", name: "Aptitude Skills Building", credits: 2 },
      { code: "UCS321", name: "AI for Engineers", credits: 3 }
    ],
    4: [
      { code: "UEE401", name: "Alternating Current Machines", credits: 4.5 },
      { code: "UTA018", name: "Object Oriented Programming", credits: 4 },
      { code: "UEE409", name: "Network Theory", credits: 4.5 },
      { code: "UES301", name: "Analog Circuits", credits: 3 },
      { code: "UMA035", name: "Optimization Techniques", credits: 4 },
      { code: "UHU052", name: "The Evolutionary Basis of Human Behaviour for Engineers", credits: 1 },
      { code: "UCS421", name: "Ethics and Risk Mitigations of AI", credits: 3 }
    ],
    5: [
      { code: "UEE509", name: "Power System Analysis", credits: 4.5 },
      { code: "UEE511", name: "Embedded System Design and IoT", credits: 4 },
      { code: "UEE504", name: "Power Electronics", credits: 4.5 },
      { code: "UPH401", name: "Electrical and Electronic Engineering Materials", credits: 3 },
      { code: "UTA025", name: "Innovation and Entrepreneurship", credits: 3 },
      { code: "UEE410", name: "Data Structures and Algorithms", credits: 4 },
      { code: "PEC1", name: "Elective-I", credits: 3 }
    ],
    6: [
      { code: "UEE616", name: "Industrial Drives and Automation", credits: 4 },
      { code: "UEE513", name: "Electrical System Design", credits: 2 },
      { code: "UEE610", name: "Power System Protection", credits: 4 },
      { code: "ULC601", name: "Machine Learning Techniques", credits: 4 },
      { code: "UEE510", name: "High Voltage Engineering", credits: 3 },
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "PEC2", name: "Elective-II", credits: 3 },
      { code: "UEE795", name: "Capstone Project (Start)", credits: 0, excludeFromGpa: true }
    ],
    7: [
      { code: "UEE705", name: "Sustainable Energy Systems", credits: 3 },
      { code: "UEE706", name: "IoT and Real Time Systems", credits: 3 },
      { code: "PEC3", name: "Elective-III", credits: 3 },
      { code: "OEC1", name: "Generic Elective", credits: 2 },
      { code: "UEE795", name: "Capstone Project", credits: 8 }
    ],
    8: [
      { code: "UEE894", name: "Project Semester", credits: 15 }
    ]
  },

  EIC: {
    1: [
      { code: "UPH004", name: "Applied Physics", credits: 4.5 },
      { code: "UMA010", name: "Mathematics-I", credits: 3.5 },
      { code: "UTA003", name: "Computer Programming", credits: 4 },
      { code: "UEC001", name: "Electronic Engineering", credits: 4.5 },
      { code: "UTA015", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 }
    ],
    2: [
      { code: "UCB008", name: "Applied Chemistry", credits: 4.5 },
      { code: "UEE001", name: "Electrical Engineering", credits: 4.5 },
      { code: "UEN002", name: "Energy and Environment", credits: 3 },
      { code: "UMA004", name: "Mathematics-II", credits: 3.5 },
      { code: "UES009", name: "Mechanics", credits: 2.5 },
      { code: "UTA018", name: "Object Oriented Programming", credits: 4 },
      { code: "UTA016", name: "Engineering Design Project-I", credits: 3 }
    ],
    3: [
      { code: "UCS410", name: "Probability and Statistics", credits: 4 },
      { code: "UTA025", name: "Innovation and Entrepreneurship", credits: 3 },
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "UES012", name: "Engineering Materials", credits: 4.5 },
      { code: "UEI305", name: "Measurement Science", credits: 3.5 },
      { code: "UEI407", name: "Signals and Systems", credits: 3.5 },
      { code: "UTA024", name: "Engineering Design Project-II", credits: 3 }
    ],
    4: [
      { code: "UES018", name: "Manufacturing Techniques", credits: 3 },
      { code: "UMA035", name: "Optimization Techniques", credits: 4 },
      { code: "UEE503", name: "Network Analysis and Synthesis", credits: 3.5 },
      { code: "UEI403", name: "Electrical and Electronic Measurements", credits: 4.5 },
      { code: "UEI501", name: "Control Systems", credits: 4.5 },
      { code: "UEI408", name: "Analog Devices and Circuits", credits: 4.5 }
    ],
    5: [
      { code: "UEI607", name: "Digital Signal Processing and Applications", credits: 4.5 },
      { code: "UEI610", name: "Fundamentals of Microprocessors and Microcontrollers", credits: 4 },
      { code: "UEI608", name: "Bio-Medical Instrumentation", credits: 4 },
      { code: "UEI509", name: "Digital Systems", credits: 4.5 },
      { code: "UEI601", name: "Industrial Instrumentation", credits: 4.5 },
      { code: "OEC1", name: "Generic Elective", credits: 2 }
    ],
    6: [
      { code: "UEI844", name: "Virtual Instrumentation", credits: 3.5 },
      { code: "UEI604", name: "Process Dynamics and Control", credits: 4.5 },
      { code: "UEI701", name: "Data Acquisition and System Design", credits: 4 },
      { code: "UCS540", name: "Data Structure and Algorithms", credits: 4 },
      { code: "UCS411", name: "Artificial Intelligence", credits: 4 },
      { code: "PEC1", name: "Elective-I", credits: 3 },
      { code: "PEC2", name: "Elective-II", credits: 3 },
      { code: "UEI793", name: "Capstone Project (Start)", credits: 0, excludeFromGpa: true }
    ],
    7: [
      { code: "UEI704", name: "Soft Computing Techniques", credits: 4 },
      { code: "UEI801", name: "Advanced Process Control", credits: 4.5 },
      { code: "UEI793", name: "Capstone Project", credits: 8 },
      { code: "PEC3", name: "Elective-III", credits: 4 },
      { code: "PEC4", name: "Elective-IV", credits: 3 }
    ],
    8: [
      { code: "UEI896", name: "Project Semester", credits: 15 }
    ]
  },

  BME: {
    1: [
      { code: "UMA015", name: "Calculus-I", credits: 4.5 },
      { code: "UTA003", name: "Computer Programming", credits: 4 },
      { code: "UCB028", name: "General Chemistry-I", credits: 4.5 },
      { code: "UPH010", name: "Physics with Calculus-I", credits: 4.5 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UBM001", name: "Introduction to Bioengineering Applications", credits: 3.5 }
    ],
    2: [
      { code: "UMA016", name: "Calculus-II", credits: 4.5 },
      { code: "UCB029", name: "General Chemistry-II", credits: 4.5 },
      { code: "UPH011", name: "Physics with Calculus-II", credits: 4.5 },
      { code: "UBM032", name: "Engineering Statics", credits: 3.5 },
      { code: "UEN002", name: "Energy and Environment", credits: 3 },
      { code: "UBM002", name: "Orientation and Introduction to Bioengineering Computing", credits: 4 }
    ],
    3: [
      { code: "UBM009", name: "Bioengineering Thermodynamics", credits: 3.5 },
      { code: "UMA017", name: "Differential Equations", credits: 4.5 },
      { code: "UBM031", name: "Electrical Circuits", credits: 4.5 },
      { code: "UBM003", name: "Fundamental of Life Sciences", credits: 4 },
      { code: "UBM024", name: "Freshman Design Innovation-I", credits: 3 },
      { code: "UBM008", name: "Biomaterials", credits: 3 }
    ],
    4: [
      { code: "UMA018", name: "Calculus-III", credits: 4.5 },
      { code: "UBM007", name: "Additive Manufacturing in Biomedical Engineering", credits: 3 },
      { code: "UBM025", name: "Freshman Design Innovation-II", credits: 3 },
      { code: "UBM006", name: "Introduction to Biomechanics", credits: 4.5 },
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "UBM005", name: "Biomedical Quality Control", credits: 3.5 }
    ],
    5: [
      { code: "UEI614", name: "Biomedical Sensors and Measurement", credits: 4.5 },
      { code: "UBM605", name: "Data Structure and Algorithms", credits: 4 },
      { code: "UBM503", name: "Foundations of Artificial Intelligence", credits: 4 },
      { code: "PEC1", name: "Elective-I", credits: 3.5 },
      { code: "UBM504", name: "Fundamentals of Signals and System", credits: 3.5 },
      { code: "UBM505", name: "Introduction to Analog Circuits and Devices", credits: 4.5 }
    ],
    6: [
      { code: "UBM608", name: "Physiological Modelling and Control", credits: 4.5 },
      { code: "UBM694", name: "Capstone Project - I (Start)", credits: 0, excludeFromGpa: true },
      { code: "UBM602", name: "Introduction to Digital Electronics", credits: 4.5 },
      { code: "UBM607", name: "Machine Learning", credits: 4 },
      { code: "PEC2", name: "Elective-II", credits: 3.5 },
      { code: "UBM609", name: "Basic-Medical Instruments", credits: 4 },
      { code: "UBM604", name: "Biosignal Processing", credits: 3.5 },
      { code: "UCS312", name: "Database Management System", credits: 3 }
    ],
    7: [
      { code: "UBM701", name: "Medical Image Processing", credits: 4 },
      { code: "UBM702", name: "Hospital Engineering and Management", credits: 3 },
      { code: "UBM706", name: "Robotics in Healthcare", credits: 3 },
      { code: "UBM603", name: "Advanced Medical Instruments", credits: 3 },
      { code: "UBM694", name: "Capstone Project-II", credits: 8 }
    ],
    8: [
      { code: "UBM891", name: "Project Semester", credits: 15 }
    ]
  },

  CSBS: {
    1: [
      { code: "UCT101", name: "Discrete Mathematics", credits: 3.5 },
      { code: "UCT102", name: "Probability and Statistics", credits: 3 },
      { code: "UCT104", name: "Fundamentals of Computer Science", credits: 4 },
      { code: "UEE002", name: "Principles of Electrical Engineering", credits: 4 },
      { code: "UPH014", name: "Physics for Computing Science", credits: 4.5 },
      { code: "UHU011", name: "Business Communication & Value Science - I", credits: 2 }
    ],
    2: [
      { code: "UCT201", name: "Linear Algebra", credits: 3.5 },
      { code: "UCT202", name: "Statistical Modeling", credits: 4 },
      { code: "UCT203", name: "Data Structures & Algorithms", credits: 4 },
      { code: "UEC002", name: "Principles of Electronics", credits: 4 },
      { code: "UHU007", name: "Fundamentals of Economics", credits: 2 },
      { code: "UHU012", name: "Business Communication & Value Science - II", credits: 2 },
      { code: "UEN003", name: "Environmental Studies", credits: 2 }
    ],
    3: [
      { code: "UCT301", name: "Formal Language and Automata Theory", credits: 3.5 },
      { code: "UCT302", name: "Computer Organization & Architecture", credits: 4 },
      { code: "UCT303", name: "Object Oriented Programming", credits: 4 },
      { code: "UCT304", name: "Computational Statistics", credits: 4.5 },
      { code: "UCT305", name: "Software Engineering", credits: 4 }
    ],
    4: [
      { code: "UCT401", name: "Operating Systems", credits: 4 },
      { code: "UCT402", name: "Database Management Systems", credits: 4 },
      { code: "UCT403", name: "Software Design with UML", credits: 3 },
      { code: "UHU023", name: "Introduction to Innovation, IP Management and Entrepreneurship", credits: 3 },
      { code: "UHU024", name: "Design Thinking", credits: 3 },
      { code: "UMA019", name: "Operations Research", credits: 4 },
      { code: "UHU025", name: "Marketing Research & Marketing Management", credits: 2 }
    ],
    5: [
      { code: "UCT501", name: "Design and Analysis of Algorithms", credits: 4 },
      { code: "UCT502", name: "Compiler Design", credits: 4 },
      { code: "UHU029", name: "Fundamentals of Management", credits: 2 },
      { code: "UHU030", name: "Business Strategy", credits: 2 },
      { code: "UHU042", name: "Business Communication & Value Science - III", credits: 2 },
      { code: "PEC2", name: "Elective II", credits: 4 },
      { code: "PEC1", name: "Elective I", credits: 3.5 },
      { code: "UCT591", name: "Mini Project", credits: 1 }
    ],
    6: [
      { code: "UCT601", name: "Computer Networks", credits: 4 },
      { code: "UCT602", name: "Information Security", credits: 4 },
      { code: "UCT603", name: "Artificial Intelligence", credits: 4 },
      { code: "UHU043", name: "Financial & Cost Accounting", credits: 2 },
      { code: "UHU044", name: "Business Communication & Value Science - IV", credits: 3 },
      { code: "PEC3", name: "Elective III", credits: 4 },
      { code: "PEC4", name: "Elective IV", credits: 3 }
    ],
    7: [
      { code: "UCT701", name: "Usability Design of Software Applications", credits: 3 },
      { code: "UCT702", name: "IT Workshop Scilab/MATLAB", credits: 2 },
      { code: "UHU047", name: "Financial Management", credits: 2.5 },
      { code: "UHU048", name: "Human Resource Management", credits: 3 },
      { code: "PEC5", name: "Elective V", credits: 3.5 },
      { code: "PEC6", name: "Elective VI", credits: 3 },
      { code: "UHU049", name: "Services Science & Service Operational Management", credits: 4 },
      { code: "UCT703", name: "IT Project Management", credits: 4 }
    ],
    8: [
      { code: "UCT891", name: "Project Semester", credits: 15 }
    ]
  },

  AIML: {
    1: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving (C language)", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA010", name: "Mathematics - I", credits: 3.5 },
      { code: "UAI101", name: "Foundation of Machine Intelligence", credits: 2 }
    ],
    2: [
      { code: "UPH013", name: "Physics", credits: 4.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UES102", name: "Manufacturing Processes", credits: 3 },
      { code: "UMA004", name: "Mathematics-II", credits: 3.5 },
      { code: "UAI201", name: "Programming Essentials for AI and ML", credits: 3 }
    ],
    3: [
      { code: "UCS303", name: "Operating System", credits: 4 },
      { code: "UAI301", name: "Object Oriented Programming", credits: 4 },
      { code: "UCS301", name: "Data Structures", credits: 4 },
      { code: "UMA021", name: "Numerical Linear Algebra", credits: 4 },
      { code: "UTA016", name: "Engineering Design Project I", credits: 3 },
      { code: "UAI302", name: "Experiential Learning (DLI)", credits: 1 },
      { code: "UHU050", name: "Evolutionary Psychology", credits: 1 }
    ],
    4: [
      { code: "UCS415", name: "Design and Analysis of Algorithms", credits: 4 },
      { code: "UAI402", name: "Data Engineering", credits: 4 },
      { code: "UMA401", name: "Probability and Statistics", credits: 4 },
      { code: "UTA024", name: "Engineering Design Project II", credits: 3 },
      { code: "UTD002", name: "Employability Development Skills", credits: 2 },
      { code: "UCS405", name: "Discrete Mathematical Structures", credits: 3.5 },
      { code: "UAI401", name: "Experiential Learning (DLI)", credits: 1 }
    ]
  },

  AIDS: {
    1: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving (C language)", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA022", name: "Calculus for Engineers", credits: 3.5 },
      { code: "UAI101", name: "Foundation of Machine Intelligence", credits: 2 }
    ],
    2: [
      { code: "UPH013", name: "Physics", credits: 4.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UES102", name: "Manufacturing Processes", credits: 3 },
      { code: "UMA023", name: "Differential Equations and Linear Algebra", credits: 3.5 },
      { code: "UAI201", name: "Programming Essentials for AI and ML", credits: 3 }
    ],
    3: [
      { code: "UCS303", name: "Operating System", credits: 4 },
      { code: "UAI301", name: "Object Oriented Programming", credits: 4 },
      { code: "UCS301", name: "Data Structures", credits: 4 },
      { code: "UMA021", name: "Numerical Linear Algebra", credits: 4 },
      { code: "UTA016", name: "Engineering Design Project I", credits: 3 },
      { code: "UAI302", name: "Experiential Learning", credits: 1 },
      { code: "UHU050", name: "Evolutionary Psychology", credits: 1 }
    ],
    4: [
      { code: "UCS415", name: "Design and Analysis of Algorithms", credits: 4 },
      { code: "UCS310", name: "Database Management Systems", credits: 4 },
      { code: "UMA401", name: "Probability and Statistics", credits: 4 },
      { code: "UTA035", name: "Engineering Design Project II", credits: 3 },
      { code: "UTD002", name: "Employability Development Skills", credits: 2 },
      { code: "UCS405", name: "Discrete Mathematical Structures", credits: 3.5 },
      { code: "UAI401", name: "Experiential Learning", credits: 1 }
    ],
    5: [
      { code: "UAI504", name: "Computer Networks", credits: 3 },
      { code: "UAI501", name: "Image Processing", credits: 4 },
      { code: "UCS503", name: "Software Engineering", credits: 4 },
      { code: "UAI503", name: "Computer Architecture and Organization", credits: 3 },
      { code: "UAI502", name: "Advanced Deep Learning", credits: 4 },
      { code: "UAI402", name: "Foundation of Data Engineering", credits: 4 },
      { code: "PEC1", name: "Elective-I", credits: 3 }
    ],
    6: [
      { code: "UCS701", name: "Theory of Computation", credits: 3.5 },
      { code: "UMA071", name: "Numerical Optimization", credits: 4 },
      { code: "UAI601", name: "Accelerated Computing", credits: 4 },
      { code: "UTA025", name: "Innovation and Entrepreneurship", credits: 3 },
      { code: "OEC1", name: "Generic Elective", credits: 2 },
      { code: "PEC2", name: "Elective-II", credits: 3 },
      { code: "PEC3", name: "Elective-III", credits: 3 },
      { code: "UCS797", name: "Capstone Project", credits: 0, excludeFromGpa: true }
    ]
  },

  ECE: {
    1: [{ code: "SCHEME_ECE_S1", name: "ECE Semester 1 (from UG ECE 2025.pdf)", credits: 18 }],
    2: [{ code: "SCHEME_ECE_S2", name: "ECE Semester 2 (from UG ECE 2025.pdf)", credits: 18 }],
    3: [{ code: "SCHEME_ECE_S3", name: "ECE Semester 3 (from UG ECE 2025.pdf)", credits: 23.5 }],
    4: [{ code: "SCHEME_ECE_S4", name: "ECE Semester 4 (from UG ECE 2025.pdf)", credits: 27.5 }],
    5: [{ code: "SCHEME_ECE_S5", name: "ECE Semester 5 (from UG ECE 2025.pdf)", credits: 30.5 }],
    6: [{ code: "SCHEME_ECE_S6", name: "ECE Semester 6 (from UG ECE 2025.pdf)", credits: 21 }],
    7: [{ code: "SCHEME_ECE_S7", name: "ECE Semester 7 (from UG ECE 2025.pdf)", credits: 20 }],
    8: [{ code: "SCHEME_ECE_S8", name: "ECE Semester 8 (from UG ECE 2025.pdf)", credits: 15 }]
  },

  ENC: {
    1: [{ code: "SCHEME_ENC_S1", name: "ENC Semester 1 (from ENC_2025_scheme.pdf)", credits: 19 }],
    2: [{ code: "SCHEME_ENC_S2", name: "ENC Semester 2 (from ENC_2025_scheme.pdf)", credits: 18 }],
    3: [{ code: "SCHEME_ENC_S3", name: "ENC Semester 3 (from ENC_2025_scheme.pdf)", credits: 25 }],
    4: [{ code: "SCHEME_ENC_S4", name: "ENC Semester 4 (from ENC_2025_scheme.pdf)", credits: 27 }],
    5: [{ code: "SCHEME_ENC_S5", name: "ENC Semester 5 (from ENC_2025_scheme.pdf)", credits: 22 }],
    6: [{ code: "SCHEME_ENC_S6", name: "ENC Semester 6 (from ENC_2025_scheme.pdf)", credits: 20 }],
    7: [{ code: "SCHEME_ENC_S7", name: "ENC Semester 7 (from ENC_2025_scheme.pdf)", credits: 20 }],
    8: [{ code: "SCHEME_ENC_S8", name: "ENC Semester 8 (from ENC_2025_scheme.pdf)", credits: 15 }]
  },

  EVD: {
    1: [{ code: "SCHEME_EVD_S1", name: "EVD Semester 1 (from UG EVD 2024-2028 .pdf)", credits: 18 }],
    2: [{ code: "SCHEME_EVD_S2", name: "EVD Semester 2 (from UG EVD 2024-2028 .pdf)", credits: 18 }],
    3: [{ code: "SCHEME_EVD_S3", name: "EVD Semester 3 (from UG EVD 2024-2028 .pdf)", credits: 24 }],
    4: [{ code: "SCHEME_EVD_S4", name: "EVD Semester 4 (from UG EVD 2024-2028 .pdf)", credits: 29.5 }],
    5: [{ code: "SCHEME_EVD_S5", name: "EVD Semester 5 (from UG EVD 2024-2028 .pdf)", credits: 27.5 }],
    6: [{ code: "SCHEME_EVD_S6", name: "EVD Semester 6 (from UG EVD 2024-2028 .pdf)", credits: 17.5 }],
    7: [{ code: "SCHEME_EVD_S7", name: "EVD Semester 7 (from UG EVD 2024-2028 .pdf)", credits: 20.5 }],
    8: [{ code: "SCHEME_EVD_S8", name: "EVD Semester 8 (from UG EVD 2024-2028 .pdf)", credits: 15 }]
  },

  MEE: {
    1: [{ code: "SCHEME_MEE_S1", name: "MEE Semester 1 (from BE_MEE_Scheme_2025_Latest.pdf)", credits: 18 }],
    2: [{ code: "SCHEME_MEE_S2", name: "MEE Semester 2 (from BE_MEE_Scheme_2025_Latest.pdf)", credits: 18 }],
    3: [{ code: "SCHEME_MEE_S3", name: "MEE Semester 3 (from BE_MEE_Scheme_2025_Latest.pdf)", credits: 23.5 }],
    4: [{ code: "SCHEME_MEE_S4", name: "MEE Semester 4 (from BE_MEE_Scheme_2025_Latest.pdf)", credits: 28 }],
    5: [{ code: "SCHEME_MEE_S5", name: "MEE Semester 5 (from BE_MEE_Scheme_2025_Latest.pdf)", credits: 24 }],
    6: [{ code: "SCHEME_MEE_S6", name: "MEE Semester 6 (from BE_MEE_Scheme_2025_Latest.pdf)", credits: 26 }],
    7: [{ code: "SCHEME_MEE_S7", name: "MEE Semester 7 (from BE_MEE_Scheme_2025_Latest.pdf)", credits: 23.5 }],
    8: [{ code: "SCHEME_MEE_S8", name: "MEE Semester 8 (from BE_MEE_Scheme_2025_Latest.pdf)", credits: 15 }]
  },

  MCE: {
    1: [{ code: "SCHEME_MCE_S1", name: "Mechatronics Semester 1", credits: 18 }],
    2: [{ code: "SCHEME_MCE_S2", name: "Mechatronics Semester 2", credits: 18 }],
    3: [{ code: "SCHEME_MCE_S3", name: "Mechatronics Semester 3", credits: 24 }],
    4: [{ code: "SCHEME_MCE_S4", name: "Mechatronics Semester 4", credits: 28 }],
    5: [{ code: "SCHEME_MCE_S5", name: "Mechatronics Semester 5", credits: 26 }],
    6: [{ code: "SCHEME_MCE_S6", name: "Mechatronics Semester 6", credits: 22 }],
    7: [{ code: "SCHEME_MCE_S7", name: "Mechatronics Semester 7", credits: 27.5 }],
    8: [{ code: "SCHEME_MCE_S8", name: "Mechatronics Semester 8", credits: 15 }]
  },

  RAI: {
    1: [{ code: "SCHEME_RAI_S1", name: "RAI Semester 1", credits: 18 }],
    2: [{ code: "SCHEME_RAI_S2", name: "RAI Semester 2", credits: 18 }],
    3: [{ code: "SCHEME_RAI_S3", name: "RAI Semester 3", credits: 25.5 }],
    4: [{ code: "SCHEME_RAI_S4", name: "RAI Semester 4", credits: 24 }],
    5: [{ code: "SCHEME_RAI_S5", name: "RAI Semester 5", credits: 26.5 }],
    6: [{ code: "SCHEME_RAI_S6", name: "RAI Semester 6", credits: 24.5 }],
    7: [{ code: "SCHEME_RAI_S7", name: "RAI Semester 7", credits: 26 }],
    8: [{ code: "SCHEME_RAI_S8", name: "RAI Semester 8", credits: 15 }]
  },

  CIVIL: {
    1: [{ code: "SCHEME_CIVIL_S1", name: "Civil Semester 1", credits: 18 }],
    2: [{ code: "SCHEME_CIVIL_S2", name: "Civil Semester 2", credits: 18 }],
    3: [{ code: "SCHEME_CIVIL_S3", name: "Civil Semester 3", credits: 23 }],
    4: [{ code: "SCHEME_CIVIL_S4", name: "Civil Semester 4", credits: 22.5 }],
    5: [{ code: "SCHEME_CIVIL_S5", name: "Civil Semester 5", credits: 25 }],
    6: [{ code: "SCHEME_CIVIL_S6", name: "Civil Semester 6", credits: 22 }],
    7: [{ code: "SCHEME_CIVIL_S7", name: "Civil Semester 7", credits: 15 }],
    8: [{ code: "SCHEME_CIVIL_S8", name: "Civil Semester 8", credits: 23.5 }]
  },

  CHEM: {
    1: [{ code: "SCHEME_CHEM_S1", name: "Chemical Semester 1", credits: 18 }],
    2: [{ code: "SCHEME_CHEM_S2", name: "Chemical Semester 2", credits: 18 }],
    3: [{ code: "SCHEME_CHEM_S3", name: "Chemical Semester 3", credits: 27 }],
    4: [{ code: "SCHEME_CHEM_S4", name: "Chemical Semester 4", credits: 25.5 }],
    5: [{ code: "SCHEME_CHEM_S5", name: "Chemical Semester 5", credits: 22 }],
    6: [{ code: "SCHEME_CHEM_S6", name: "Chemical Semester 6", credits: 22 }],
    7: [{ code: "SCHEME_CHEM_S7", name: "Chemical Semester 7", credits: 15 }],
    8: [{ code: "SCHEME_CHEM_S8", name: "Chemical Semester 8", credits: 25 }]
  },

  BIOTECH: {
    1: [{ code: "SCHEME_BTD_S1", name: "Biotech Semester 1", credits: 18 }],
    2: [{ code: "SCHEME_BTD_S2", name: "Biotech Semester 2", credits: 21.5 }],
    3: [{ code: "SCHEME_BTD_S3", name: "Biotech Semester 3", credits: 22.5 }],
    4: [{ code: "SCHEME_BTD_S4", name: "Biotech Semester 4", credits: 18 }],
    5: [{ code: "SCHEME_BTD_S5", name: "Biotech Semester 5", credits: 18 }],
    6: [{ code: "SCHEME_BTD_S6", name: "Biotech Semester 6", credits: 22 }]
  }
};

const BRANCH_META = {
  COE:     { emoji: "💻", name: "Computer Engineering", abbr: "COE" },
  COPC:     { emoji: "🖥️", name: "Computer Science & Engineering", abbr: "COPC" },
  CSBS:    { emoji: "📊", name: "Computer Science & Business Systems", abbr: "CSBS" },
  ENC:     { emoji: "🔌", name: "Electronics & Computer Engineering", abbr: "ENC" },
  BIOTECH: { emoji: "🧬", name: "Biotechnology", abbr: "BT" },
  ECE:     { emoji: "📡", name: "Electronics & Communication Engineering", abbr: "ECE" },
  EEC:     { emoji: "⚡", name: "Electrical & Computer Engineering", abbr: "EEC" },
  EVD:     { emoji: "🧠", name: "Electronics Engineering (VLSI Design & Technology)", abbr: "EVD" },
  EIC:     { emoji: "🎛️", name: "Electronics (Instrumentation and Control) Engineering", abbr: "EIC" },
  EE:      { emoji: "⚡", name: "Electrical Engineering", abbr: "EE" },
  CIVIL:   { emoji: "🏗️", name: "Civil Engineering with Computer Applications", abbr: "CIVIL" },
  CHEM:    { emoji: "🧪", name: "Chemical Engineering", abbr: "CHEM" },
  MEE:     { emoji: "⚙️", name: "Mechanical Engineering", abbr: "MEE" },
  MCE:     { emoji: "🤖", name: "Mechatronics Engineering", abbr: "MCE" },
  RAI:     { emoji: "🦾", name: "Robotics & Artificial Intelligence", abbr: "RAI" },
  BME:     { emoji: "🩺", name: "Biomedical Engineering", abbr: "BME" },
  AIML:    { emoji: "🤖", name: "Artificial Intelligence & Machine Learning", abbr: "AI & ML" },
  AIDS:    { emoji: "📉", name: "Artificial Intelligence & Data Science", abbr: "AI & DS" }
};

const formatBranchLabel = (key) => {
  const b = BRANCH_META[key];
  return b ? `${b.emoji} ${b.name} (${b.abbr})` : key;
};

const GRADE_POINTS = {
  "A+": 10, "A": 10, "A-": 9, "B": 8, "B-": 7, "C": 6, "D": 4, "E": 2, "F": 0, "I": null, "X": null
};
const GRADE_OPTIONS = ["A+", "A", "A-", "B", "B-", "C", "D", "E", "F", "I", "X"];
const HISTORY_KEY = "thaparos-gpa-history-v3";
const THEME_KEY = "thaparos-theme";

let activeCalcMode = "sgpa";
let currentCourses = [];
let semesterRows = [
  { sgpa: "", credits: "" },
  { sgpa: "", credits: "" }
];
let toastTimer = null;

const tabSgpa = document.getElementById("tabSgpa");
const tabCgpa = document.getElementById("tabCgpa");
const sgpaView = document.getElementById("sgpaView");
const cgpaView = document.getElementById("cgpaView");
const branchSelect = document.getElementById("branchSelect");
const semesterSelect = document.getElementById("semesterSelect");
const coursesList = document.getElementById("coursesList");
const semestersList = document.getElementById("semestersList");
const courseSummaryTitle = document.getElementById("courseSummaryTitle");
const courseCountMeta = document.getElementById("courseCountMeta");
const cgpaSemMeta = document.getElementById("cgpaSemMeta");
const readoutLabel = document.getElementById("readoutLabel");
const gpaValue = document.getElementById("gpaValue");
const mobileLabel = document.getElementById("mobileLabel");
const mobileGpaValue = document.getElementById("mobileGpaValue");
const mobileMeta = document.getElementById("mobileMeta");
const addCourseBtn = document.getElementById("addCourseBtn");
const addSemesterBtn = document.getElementById("addSemesterBtn");
const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");
const themeIcon = document.getElementById("themeIcon");
const historyBtn = document.getElementById("historyBtn");
const historyCount = document.getElementById("historyCount");
const historyModal = document.getElementById("historyModal");
const closeHistoryBtn = document.getElementById("closeHistoryBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const historyList = document.getElementById("historyList");
const toastEl = document.getElementById("toast");

const SUN_SVG = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
const MOON_SVG = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const TRASH_SVG = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>`;

function toSafeNumber(val, fallback = 0) {
  const n = typeof val === "number" ? val : parseFloat(String(val ?? "").trim());
  return Number.isFinite(n) ? n : fallback;
}

function init() {
  branchSelect.value = "";
  populateSemesters();
  currentCourses = [];
  courseSummaryTitle.textContent = "Select a branch & semester";
  renderCourses();
  renderSemesters();
  updateHistoryBadge();
  bindEvents();
  initTheme();
  setCalcMode("sgpa");
}

function setCalcMode(mode) {
  activeCalcMode = mode;
  const isSgpa = mode === "sgpa";
  tabSgpa.classList.toggle("active", isSgpa);
  tabCgpa.classList.toggle("active", !isSgpa);
  tabSgpa.setAttribute("aria-selected", String(isSgpa));
  tabCgpa.setAttribute("aria-selected", String(!isSgpa));
  sgpaView.classList.toggle("hidden", !isSgpa);
  cgpaView.classList.toggle("hidden", isSgpa);
  readoutLabel.textContent = isSgpa ? "Current SGPA" : "Current CGPA";
  mobileLabel.textContent = isSgpa ? "Current SGPA" : "Current CGPA";
  recalculate();
}

function populateSemesters() {
  const branch = branchSelect.value;
  if (!branch || !COURSE_DATA[branch]) {
    semesterSelect.innerHTML = `<option value="">Select semester</option>`;
    semesterSelect.value = "";
    return;
  }
  const sems = Object.keys(COURSE_DATA[branch]);
  semesterSelect.innerHTML = sems.map((sem) => `<option value="${sem}">${sem}</option>`).join("");
  semesterSelect.value = sems[0] || "";
}

function loadPreset() {
  const branch = branchSelect.value;
  const sem = semesterSelect.value;
  if (!branch || !sem || !COURSE_DATA[branch]?.[sem]) {
    currentCourses = [];
    courseSummaryTitle.textContent = "Select a branch & semester";
    renderCourses();
    return;
  }
  currentCourses = COURSE_DATA[branch][sem].map((c) => ({
    code: c.code ?? "",
    name: c.name ?? "",
    credits: toSafeNumber(c.credits, 0),
    grade: GRADE_OPTIONS.includes(c.grade) ? c.grade : "A+",
    excludeFromGpa: Boolean(c.excludeFromGpa)
  }));
  courseSummaryTitle.textContent = `${formatBranchLabel(branch)} • ${sem}`;
  renderCourses();
}

function renderCourses() {
  coursesList.innerHTML = "";
  currentCourses.forEach((course, idx) => {
    const row = document.createElement("div");
    row.className = "course-row";
    const activeGrade = GRADE_OPTIONS.includes(course.grade) ? course.grade : "A+";
    const gradeOptionsHtml = GRADE_OPTIONS.map(
      (g) => `<option value="${g}" ${activeGrade === g ? "selected" : ""}>${g} (${GRADE_POINTS[g] ?? "Excl"})</option>`
    ).join("");

    row.innerHTML = `
      <input class="course-code-input" type="text" value="${escapeAttr(course.code)}" placeholder="CODE" data-idx="${idx}" data-field="code" />
      <input class="course-name-input" type="text" value="${escapeAttr(course.name)}" placeholder="Course Name" data-idx="${idx}" data-field="name" />
      <input class="course-credit-input" type="number" step="0.5" min="0" value="${toSafeNumber(course.credits, 0)}" data-idx="${idx}" data-field="credits" />
      <select class="course-grade-select" data-idx="${idx}" data-field="grade">${gradeOptionsHtml}</select>
      <button class="delete-btn" type="button" title="Remove course" data-del="${idx}">${TRASH_SVG}</button>
    `;
    coursesList.appendChild(row);
  });
  recalculate();
}

function renderSemesters() {
  semestersList.innerHTML = "";
  semesterRows.forEach((rowData, idx) => {
    const row = document.createElement("div");
    row.className = "sem-row";
    row.innerHTML = `
      <div class="sem-badge mono">S${idx + 1}</div>
      <input class="sem-sgpa-input mono" type="number" step="0.01" min="0" max="10" placeholder="SGPA" aria-label="SGPA (0-10)" value="${escapeAttr(rowData.sgpa)}" data-sem-idx="${idx}" data-sem-field="sgpa" />
      <input class="sem-credit-input mono" type="number" step="0.5" min="0" placeholder="Credits" aria-label="Credits" value="${escapeAttr(rowData.credits)}" data-sem-idx="${idx}" data-sem-field="credits" />
      <button class="delete-btn" type="button" title="Remove semester" data-sem-del="${idx}">${TRASH_SVG}</button>
    `;
    semestersList.appendChild(row);
  });
  recalculate();
}

function recalculate() {
  let totalCredits = 0;
  let totalPoints = 0;
  let validCourseCount = 0;

  currentCourses.forEach((c) => {
    if (c.excludeFromGpa) return;
    const cr = toSafeNumber(c.credits, 0);
    const pts = GRADE_POINTS[c.grade];
    if (pts !== null && pts !== undefined && cr > 0) {
      totalCredits += cr;
      totalPoints += cr * pts;
      validCourseCount += 1;
    }
  });

  const sgpaFormatted = (validCourseCount > 0 && totalCredits > 0 ? totalPoints / totalCredits : 0).toFixed(2);
  const sgpaMeta = `${currentCourses.length} courses • ${totalCredits.toFixed(1)} cr`;

  let semCredits = 0;
  let weightedSum = 0;
  let filledSems = 0;

  semesterRows.forEach((r) => {
    const rawSgpa = String(r.sgpa ?? "").trim();
    const rawCr = String(r.credits ?? "").trim();
    if (rawSgpa === "" || rawCr === "") return;
    const sgpaVal = parseFloat(rawSgpa);
    const crVal = parseFloat(rawCr);
    if (Number.isFinite(sgpaVal) && sgpaVal >= 0 && sgpaVal <= 10 && Number.isFinite(crVal) && crVal > 0) {
      weightedSum += sgpaVal * crVal;
      semCredits += crVal;
      filledSems += 1;
    }
  });

  const cgpaFormatted = (filledSems > 0 && semCredits > 0 ? weightedSum / semCredits : 0).toFixed(2);
  const cgpaMeta = `${filledSems} sems • ${semCredits.toFixed(1)} cr`;

  courseCountMeta.textContent = sgpaMeta;
  cgpaSemMeta.textContent = cgpaMeta;

  if (activeCalcMode === "sgpa") {
    gpaValue.textContent = sgpaFormatted;
    mobileGpaValue.textContent = sgpaFormatted;
    mobileMeta.textContent = sgpaMeta;
  } else {
    gpaValue.textContent = cgpaFormatted;
    mobileGpaValue.textContent = cgpaFormatted;
    mobileMeta.textContent = cgpaMeta;
  }
}

function getHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setHistory(items) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  updateHistoryBadge();
}

function updateHistoryBadge() {
  historyCount.textContent = String(getHistory().length);
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2000);
}

function bindEvents() {
  tabSgpa.addEventListener("click", () => setCalcMode("sgpa"));
  tabCgpa.addEventListener("click", () => setCalcMode("cgpa"));

  branchSelect.addEventListener("change", () => {
    populateSemesters();
    loadPreset();
  });

  semesterSelect.addEventListener("change", loadPreset);

  const handleCourseChange = (e) => {
    const idx = Number(e.target.dataset.idx);
    const field = e.target.dataset.field;
    if (!Number.isInteger(idx) || !field || !currentCourses[idx]) return;
    currentCourses[idx][field] = field === "credits"
      ? (e.target.value === "" ? 0 : toSafeNumber(e.target.value, 0))
      : e.target.value;
    recalculate();
  };
  coursesList.addEventListener("input", handleCourseChange);
  coursesList.addEventListener("change", handleCourseChange);

  coursesList.addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-del]");
    if (!delBtn) return;
    currentCourses.splice(Number(delBtn.dataset.del), 1);
    renderCourses();
  });

  addCourseBtn.addEventListener("click", () => {
    currentCourses.push({ code: "", name: "Custom Course", credits: 3.0, grade: "A+" });
    renderCourses();
  });

  const handleSemChange = (e) => {
    const idx = Number(e.target.dataset.semIdx);
    const field = e.target.dataset.semField;
    if (!Number.isInteger(idx) || !field || !semesterRows[idx]) return;
    semesterRows[idx][field] = e.target.value;
    recalculate();
  };
  semestersList.addEventListener("input", handleSemChange);
  semestersList.addEventListener("change", handleSemChange);

  semestersList.addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-sem-del]");
    if (!delBtn) return;
    semesterRows.splice(Number(delBtn.dataset.semDel), 1);
    renderSemesters();
  });

  addSemesterBtn.addEventListener("click", () => {
    semesterRows.push({ sgpa: "", credits: "" });
    renderSemesters();
  });

  saveBtn.addEventListener("click", () => {
    recalculate();
    const items = getHistory();
    const isSgpa = activeCalcMode === "sgpa";
    items.unshift({
      id: Date.now(),
      mode: activeCalcMode,
      label: isSgpa
        ? `SGPA • ${formatBranchLabel(branchSelect.value)} • ${semesterSelect.value}`
        : `CGPA • ${semesterRows.length} semesters`,
      branch: branchSelect.value,
      semester: semesterSelect.value,
      courses: currentCourses.map((c) => ({ ...c })),
      semesters: semesterRows.map((r) => ({ ...r })),
      gpa: gpaValue.textContent,
      date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
    setHistory(items.slice(0, 30));
    showToast(`Saved ${activeCalcMode.toUpperCase()} to History`);
  });

  resetBtn.addEventListener("click", () => {
    if (activeCalcMode === "sgpa") {
      branchSelect.value = "";
      populateSemesters();
      currentCourses = [];
      courseSummaryTitle.textContent = "Select a branch & semester";
      renderCourses();
      showToast("Reset SGPA");
    } else {
      semesterRows = [
        { sgpa: "", credits: "" },
        { sgpa: "", credits: "" }
      ];
      renderSemesters();
      showToast("Reset CGPA rows");
    }
  });

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  historyBtn.addEventListener("click", () => {
    renderHistory();
    historyModal.classList.remove("hidden");
  });

  closeHistoryBtn.addEventListener("click", () => historyModal.classList.add("hidden"));
  historyModal.addEventListener("click", (e) => {
    if (e.target === historyModal) historyModal.classList.add("hidden");
  });

  clearHistoryBtn.addEventListener("click", () => {
    setHistory([]);
    renderHistory();
  });

  historyList.addEventListener("click", (e) => {
    const delItem = e.target.closest("[data-hist-del]");
    if (delItem) {
      setHistory(getHistory().filter((x) => x.id !== Number(delItem.dataset.histDel)));
      renderHistory();
      return;
    }

    const loadBtn = e.target.closest("[data-hist-load]");
    if (!loadBtn) return;
    const entry = getHistory().find((x) => x.id === Number(loadBtn.dataset.histLoad));
    if (!entry) return;

    if (entry.mode === "cgpa" && Array.isArray(entry.semesters)) {
      semesterRows = entry.semesters.map((r) => ({
        sgpa: String(r?.sgpa ?? ""),
        credits: String(r?.credits ?? "")
      }));
      renderSemesters();
      setCalcMode("cgpa");
    } else {
      if (COURSE_DATA[entry.branch]) {
        branchSelect.value = entry.branch;
        populateSemesters();
        if (COURSE_DATA[entry.branch][entry.semester]) {
          semesterSelect.value = entry.semester;
        }
      }
      courseSummaryTitle.textContent = `${formatBranchLabel(entry.branch)} • ${entry.semester}`;
      currentCourses = (entry.courses || []).map((c) => ({
        code: c?.code ?? "",
        name: c?.name ?? "",
        credits: toSafeNumber(c?.credits, 0),
        grade: GRADE_OPTIONS.includes(c?.grade) ? c.grade : "A+",
        excludeFromGpa: Boolean(c?.excludeFromGpa)
      }));
      renderCourses();
      setCalcMode("sgpa");
    }

    historyModal.classList.add("hidden");
    showToast("Loaded snapshot");
  });
}

function renderHistory() {
  const items = getHistory();
  if (items.length === 0) {
    historyList.innerHTML = `<p class="muted">No saved snapshots yet. Hit Save anytime.</p>`;
    return;
  }

  historyList.innerHTML = items
    .map(
      (item) => `
      <div class="history-item">
        <button class="history-load" type="button" data-hist-load="${item.id}">
          <div>
            <div style="font-weight:600">${escapeHtml(item.label)}</div>
            <div class="muted">${escapeHtml(item.date)}</div>
          </div>
          <div class="mono history-gpa">${escapeHtml(item.gpa)}</div>
        </button>
        <button class="delete-btn" type="button" title="Delete snapshot" data-hist-del="${item.id}">${TRASH_SVG}</button>
      </div>`
    )
    .join("");
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeLabel.textContent = theme === "dark" ? "Dark" : "Light";
  themeIcon.innerHTML = theme === "dark" ? MOON_SVG : SUN_SVG;
}

function initTheme() {
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");
}

function escapeAttr(val) {
  return String(val ?? "").replace(/"/g, "&quot;");
}

function escapeHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

init();