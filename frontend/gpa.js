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
      { code: "UES103", name: "Programming for Problem Solving (C Language)", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA010", name: "Mathematics - I", credits: 3.5 },
      { code: "UAI101", name: "Foundation of Machine Intelligence: Concepts, Techniques and Applications", credits: 2 }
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
      { code: "UTA024", name: "Engineering Design Project II (Edge Computing Design Project)", credits: 3 },
      { code: "UTD002", name: "Employability Development Skills", credits: 2 },
      { code: "UCS405", name: "Discrete Mathematical Structures", credits: 3.5 },
      { code: "UAI401", name: "Experiential Learning (DLI)", credits: 1 }
    ],
    5: [
      { code: "UML501", name: "Deep Learning", credits: 4 },
      { code: "UML502", name: "Natural Language Processing", credits: 4 },
      { code: "UML503", name: "Computer Vision", credits: 4 },
      { code: "UCS503", name: "Software Engineering", credits: 4 },
      { code: "UAI501", name: "AI Ethics and Society", credits: 3 }
    ],
    6: [
      { code: "UML601", name: "Reinforcement Learning", credits: 4 },
      { code: "UML602", name: "Big Data Analytics", credits: 4 },
      { code: "UML603", name: "AI for Robotics", credits: 3 },
      { code: "UML604", name: "Cloud Computing for AI", credits: 3 },
      { code: "UAI601", name: "AI Project Management", credits: 3 }
    ],
    7: [
      { code: "UML701", name: "Advanced Topics in AI", credits: 3 },
      { code: "UML702", name: "AI in Industry", credits: 3 },
      { code: "UML703", name: "Research Methodology", credits: 3 },
      { code: "UML797", name: "Capstone Project I", credits: 6 }
    ],
    8: [
      { code: "UML898", name: "Capstone Project II / Internship", credits: 15 }
    ]
  },

  AIDS: {
    1: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving (C language)", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA022", name: "Calculus for Engineers", credits: 3.5 },
      { code: "UAI101", name: "Foundation of Machine Intelligence: Concepts, Techniques and Applications", credits: 2 }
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
      { code: "UTA016", name: "Engineering Design Project I (2 self-effort hours)", credits: 3 },
      { code: "UAI302", name: "Experiential Learning – Foundations and Practice", credits: 1 },
      { code: "UHU050", name: "Evolutionary Psychology", credits: 1 }
    ],
    4: [
      { code: "UCS415", name: "Design and Analysis of Algorithms", credits: 4 },
      { code: "UCS310", name: "Database Management Systems", credits: 4 },
      { code: "UMA401", name: "Probability and Statistics", credits: 4 },
      { code: "UTA035", name: "Engineering Design Project II (Edge Computing Design Project)", credits: 3 },
      { code: "UTD002", name: "Employability Development Skills", credits: 2 },
      { code: "UCS405", name: "Discrete Mathematical Structures", credits: 3.5 },
      { code: "UAI401", name: "Experiential Learning – Advanced Applications and Projects", credits: 1 }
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
    1: [
      { code: "UPH013", name: "Physics", credits: 4.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UES102", name: "Manufacturing Processes", credits: 3 },
      { code: "UMA022", name: "Calculus for Engineers", credits: 3.5 }
    ],
    2: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA023", name: "Differential Equations and Linear Algebra", credits: 3.5 }
    ],
    3: [
      { code: "UES012", name: "Engineering Materials", credits: 4.5 },
      { code: "UMA035", name: "Optimization Techniques", credits: 4 },
      { code: "UEC311", name: "Circuit Analysis and Synthesis", credits: 2.5 },
      { code: "UEC612", name: "Digital System Design", credits: 4.5 },
      { code: "UTD003", name: "Aptitude Skills Building", credits: 2 },
      { code: "UTA016", name: "Engineering Design Project - I", credits: 3 },
      { code: "UCS321", name: "AI for Engineers", credits: 3 }
    ],
    4: [
      { code: "UNC401", name: "Data Structures", credits: 4 },
      { code: "UMA033", name: "Numerical and Statistical Methods", credits: 4 },
      { code: "UEC404", name: "Signals and Systems", credits: 4.5 },
      { code: "UEC318", name: "Information and Communication Theory", credits: 3.5 },
      { code: "UEC301", name: "Analog Electronic Circuits", credits: 4.5 },
      { code: "UTA024", name: "Engineering Design Project - II", credits: 3 },
      { code: "UHU052", name: "Evolutionary Basics of Human Behaviour", credits: 1 },
      { code: "UCSXXX", name: "Ethics and Risk Mitigation in AI for Engineers", credits: 3 }
    ],
    5: [
      { code: "UEC519", name: "Analog and Digital Communication Systems", credits: 4.5 },
      { code: "UEC502", name: "Digital Signal Processing", credits: 4.5 },
      { code: "UEC512", name: "Linear Integrated Circuits and Applications", credits: 4 },
      { code: "UEC513", name: "Embedded Systems", credits: 4 },
      { code: "UEC750", name: "MOS Circuit Design", credits: 4.5 },
      { code: "UTA025", name: "Innovation & Entrepreneurship", credits: 3 },
      { code: "UECXXX", name: "Domain Specific Applications for Engineering Graduates (Track 3B)", credits: 3 },
      { code: "ELECTIVE-I", name: "Professional Elective I", credits: 3 }
    ],
    6: [
      { code: "UEC867", name: "Modern Control Theory", credits: 2.5 },
      { code: "UEC307", name: "Electromagnetic Field Theory and Transmission Lines", credits: 3.5 },
      { code: "UEC640", name: "IoT Based Systems", credits: 3 },
      { code: "UEC610", name: "Computer Architecture", credits: 3 },
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "ELECTIVE-II", name: "Professional Elective II", credits: 3 },
      { code: "ELECTIVE-III", name: "Professional Elective III", credits: 3 },
      { code: "UEC797", name: "Capstone Project (Starts)", credits: 0, excludeFromGpa: true }
    ],
    7: [
      { code: "UEC719", name: "5G Wireless Communication", credits: 4 },
      { code: "UEC720", name: "Antenna and Wave Propagation", credits: 3 },
      { code: "ELECTIVE-IV", name: "Professional Elective IV", credits: 3 },
      { code: "GENERIC", name: "Generic Elective", credits: 2 },
      { code: "UEC797", name: "Capstone Project", credits: 8 }
    ],
    8: [
      { code: "UEC890", name: "Project Semester / Start-up Semester", credits: 15 }
    ]
  },

  ENC: {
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
      { code: "UNC401", name: "Data Structures", credits: 4 },
      { code: "UNC305", name: "Discrete Mathematics", credits: 3.5 },
      { code: "UNC302", name: "Object Oriented Programming", credits: 4 },
      { code: "UNC501", name: "Operating Systems", credits: 4 },
      { code: "UEC304", name: "Electronics Devices and Circuits", credits: 4.5 },
      { code: "UCS321", name: "AI for Engineers", credits: 3 },
      { code: "UTD003", name: "Aptitude Skills Building", credits: 2 }
    ],
    4: [
      { code: "UEC716", name: "Database Management Systems", credits: 4 },
      { code: "UNC***", name: "Probability and Statistics", credits: 3.5 },
      { code: "UNC***", name: "Design and Analysis of Algorithms", credits: 4 },
      { code: "UEC***", name: "Digital System Design", credits: 4.5 },
      { code: "UNC***", name: "Machine Learning", credits: 4 },
      { code: "UTA***", name: "Engineering Design Project (Buggy)", credits: 3 },
      { code: "UHU052", name: "The Evolutionary Basis of Human Behavior for Engineers", credits: 1 },
      { code: "UCS421", name: "Ethics and Risk Mitigation in AI", credits: 3 }
    ],
    5: [
      { code: "UNC303", name: "Computer and Communication Networks", credits: 3 },
      { code: "UNC***", name: "Computer Architecture", credits: 3.5 },
      { code: "UEC***", name: "Signal System and Processing", credits: 4.5 },
      { code: "UNC***", name: "Elective-I", credits: 3 },
      { code: "UEC523", name: "Applications of AI for Electronic Systems", credits: 3 },
      { code: "UEC***", name: "Practices in Electronics Fabrication", credits: 2 },
      { code: "UTA025", name: "Innovation & Entrepreneurship", credits: 3 }
    ],
    6: [
      { code: "UEC***", name: "Digital Communication", credits: 4.5 },
      { code: "UEC***", name: "Embedded Systems and IoT", credits: 4 },
      { code: "UNC***", name: "Theory of Computation", credits: 3.5 },
      { code: "UNC***", name: "Elective-II", credits: 3 },
      { code: "UNC***", name: "Elective-III", credits: 3 },
      { code: "UNC***", name: "Programming Practices Lab - I", credits: 2 },
      { code: "UEC797", name: "Capstone Project (Starts)", credits: 0, excludeFromGpa: true }
    ],
    7: [
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "UNC***", name: "Elective-IV", credits: 3 },
      { code: "OEC***", name: "Generic Elective", credits: 2 },
      { code: "UNC***", name: "Elective-V (Department Specific Elective)", credits: 3 },
      { code: "UNC***", name: "Programming Practices Lab-II", credits: 1 },
      { code: "UEC797", name: "Capstone Project (End)", credits: 8 }
    ],
    8: [
      { code: "UNC***", name: "Internship Semester / Project Semester", credits: 15 }
    ]
  },

  EVD: {
    1: [
      { code: "UPH013", name: "Physics", credits: 4.5 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UES102", name: "Manufacturing Processes", credits: 3 },
      { code: "UMA022", name: "Calculus for Engineers", credits: 3.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 }
    ],
    2: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA023", name: "Differential Equations and Linear Algebra", credits: 3.5 }
    ],
    3: [
      { code: "UMA035", name: "Optimization Techniques", credits: 4 },
      { code: "UEC612", name: "Digital System Design", credits: 4.5 },
      { code: "UVD301", name: "Electronic Devices for Integrated Circuits", credits: 4.5 },
      { code: "UCS321", name: "AI for Engineers", credits: 3 },
      { code: "UVD302", name: "Semiconductor Materials Synthesis & Characterization", credits: 3 },
      { code: "UTD003", name: "Aptitude Skills Building", credits: 2 },
      { code: "UTA016", name: "Engineering Design Project - I", credits: 3 }
    ],
    4: [
      { code: "UEC513", name: "Embedded Systems", credits: 4 },
      { code: "UMA033", name: "Numerical and Statistical Methods", credits: 4 },
      { code: "UVD401", name: "IC Fabrication Technology & Packaging", credits: 4 },
      { code: "UEC404", name: "Signals and Systems", credits: 4.5 },
      { code: "UEC307", name: "EMFT & Transmission Lines", credits: 3.5 },
      { code: "UTA024", name: "Engineering Design Project - II", credits: 3 },
      { code: "UHU050", name: "Evolutionary Psychology", credits: 1 },
      { code: "UEC311", name: "Circuit Analysis & Synthesis", credits: 2.5 }
    ],
    5: [
      { code: "UEC502", name: "Digital Signal Processing", credits: 4.5 },
      { code: "UEC610", name: "Computer Architecture", credits: 3 },
      { code: "UVD501", name: "CMOS Digital Integrated Circuits", credits: 4.5 },
      { code: "UNC503", name: "Artificial Intelligence & Machine Learning", credits: 4 },
      { code: "UTA025", name: "Innovation & Entrepreneurship", credits: 3 },
      { code: "UEC867", name: "Modern Control Theory", credits: 2.5 },
      { code: "ELECTIVE-I", name: "Professional Elective I", credits: 3 }
    ],
    6: [
      { code: "UVD601", name: "VLSI Verification & Testing", credits: 4 },
      { code: "UVD602", name: "Analog CMOS Design", credits: 4.5 },
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "UEC797", name: "Capstone Project (Start)", credits: 0, excludeFromGpa: true },
      { code: "ELECTIVE-II", name: "Professional Elective II", credits: 3 },
      { code: "ELECTIVE-III", name: "Professional Elective III", credits: 3 }
    ],
    7: [
      { code: "UEC519", name: "Analog & Digital Communication", credits: 4.5 },
      { code: "UVD701", name: "CAD for VLSI", credits: 3 },
      { code: "UEC797", name: "Capstone Project", credits: 8 },
      { code: "GENERIC", name: "Generic Elective", credits: 2 },
      { code: "ELECTIVE-IV", name: "Professional Elective IV", credits: 3 }
    ],
    8: [
      { code: "UEC890", name: "Project Semester / Start-up Semester", credits: 15 }
    ]
  },

  MEE: {
    1: [
      { code: "UPH013", name: "Physics", credits: 4.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UES102", name: "Manufacturing Processes", credits: 3 },
      { code: "UMA022", name: "Calculus for Engineers", credits: 3.5 }
    ],
    2: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA023", name: "Differential Equations and Linear Algebra", credits: 3.5 }
    ],
    3: [
      { code: "UES009", name: "Mechanics", credits: 2.5 },
      { code: "UMA034", name: "Optimization Methods", credits: 4 },
      { code: "UME309", name: "Engineering Fluid Mechanics", credits: 3 },
      { code: "UME410", name: "Mechatronic Systems", credits: 4 },
      { code: "UME310", name: "Manufacturing Technology", credits: 3 },
      { code: "UME311", name: "Thermodynamics", credits: 3.5 },
      { code: "UME517", name: "Materials Engineering and Metallurgy", credits: 2.5 },
      { code: "UTD003", name: "Aptitude Skills Building", credits: 2 }
    ],
    4: [
      { code: "UTA027", name: "Artificial Intelligence", credits: 4 },
      { code: "UTA016", name: "Engineering Design Project - I", credits: 3 },
      { code: "UMA011", name: "Numerical Analysis", credits: 4 },
      { code: "UME414", name: "Solids and Structures", credits: 4 },
      { code: "UME308", name: "Mechanics of Machines", credits: 4 },
      { code: "UME405", name: "Computer Aided Design & Analysis", credits: 5 },
      { code: "ELECTIVE-I", name: "Professional Elective I", credits: 3 },
      { code: "UHU050", name: "Evolutionary Psychology", credits: 1 }
    ],
    5: [
      { code: "UME408", name: "Machine Design - I", credits: 4 },
      { code: "UTA024", name: "Engineering Design Project - II", credits: 3 },
      { code: "UTA025", name: "Innovation & Entrepreneurship", credits: 3 },
      { code: "GENERIC", name: "Generic Elective", credits: 2 },
      { code: "UME404", name: "Mechanics of Deformable Bodies", credits: 3.5 },
      { code: "UME718", name: "Applied Thermodynamics", credits: 4 },
      { code: "UME720", name: "Heat Transfer", credits: 4 },
      { code: "UME511", name: "Automobile Engineering", credits: 3.5 }
    ],
    6: [
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "UME606", name: "Machine Design - II", credits: 4 },
      { code: "UME719", name: "Refrigeration and Air Conditioning", credits: 4 },
      { code: "UME515", name: "Industrial Engineering", credits: 2.5 },
      { code: "UME723", name: "Fluid Machines", credits: 4 },
      { code: "UME513", name: "Dynamics & Vibrations", credits: 4 },
      { code: "UME793", name: "Capstone Project (Start)", credits: 0, excludeFromGpa: true },
      { code: "ELECTIVE-II", name: "Professional Elective II", credits: 3 }
    ],
    7: [
      { code: "ELECTIVE-III", name: "Professional Elective III", credits: 3 },
      { code: "ELECTIVE-IV", name: "Professional Elective IV", credits: 3 },
      { code: "ELECTIVE-V", name: "Professional Elective V", credits: 3 },
      { code: "UME793", name: "Capstone Project", credits: 8 }
    ],
    8: [
      { code: "UME699", name: "Project Semester / Start-up Semester", credits: 15 }
    ]
  },

  MCE: {
    1: [
      { code: "UPH013", name: "Physics", credits: 4.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UES102", name: "Manufacturing Processes", credits: 3 },
      { code: "UMA022", name: "Calculus for Engineers", credits: 3.5 }
    ],
    2: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA023", name: "Differential Equations and Linear Algebra", credits: 3.5 }
    ],
    3: [
      { code: "UES009", name: "Mechanics", credits: 2.5 },
      { code: "UMA034", name: "Optimization Methods", credits: 4 },
      { code: "UMT308", name: "Theory of Machines", credits: 3.5 },
      { code: "UMT305", name: "Applied Thermal and Fluid Engineering", credits: 4.5 },
      { code: "UMT306", name: "Signal Conditioning and Data Acquisition", credits: 3 },
      { code: "UMT307", name: "Analog and Digital Circuit Design", credits: 3.5 },
      { code: "UME517", name: "Materials Engineering and Metallurgy", credits: 2.5 },
      { code: "UTD003", name: "Aptitude Skills Building", credits: 2 }
    ],
    4: [
      { code: "UTA016", name: "Engineering Design Project I", credits: 3 },
      { code: "UMA011", name: "Numerical Analysis", credits: 4 },
      { code: "UTA018", name: "Object Oriented Programming", credits: 4 },
      { code: "UME405", name: "Computer Aided Design & Analysis", credits: 5 },
      { code: "UMT404", name: "Data Structures", credits: 3 },
      { code: "UMT405", name: "Sensors and Actuators", credits: 3 },
      { code: "UHU050", name: "Evolutionary Psychology", credits: 1 },
      { code: "ELECTIVE-I", name: "Professional Elective I", credits: 3 }
    ],
    5: [
      { code: "UTA024", name: "Engineering Design Project II", credits: 3 },
      { code: "UTA025", name: "Innovation & Entrepreneurship", credits: 3 },
      { code: "UMT503", name: "Automatic Control Systems", credits: 4 },
      { code: "UMT403", name: "Stress Analysis and Mechanical Design", credits: 4 },
      { code: "UMT504", name: "Robotics Engineering", credits: 3.5 },
      { code: "UME511", name: "Automobile Engineering", credits: 3.5 },
      { code: "GENERIC", name: "Generic Elective", credits: 2 }
    ],
    6: [
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "UEC702", name: "Microcontroller and Embedded Systems", credits: 4 },
      { code: "UMT802", name: "Industrial Automation", credits: 4 },
      { code: "UCS713", name: "Machine Learning and Image Processing", credits: 4 },
      { code: "UMT602", name: "Signals, Systems and Processing", credits: 4 },
      { code: "UMT893", name: "Capstone Project (Start)", credits: 0, excludeFromGpa: true },
      { code: "ELECTIVE-II", name: "Professional Elective II", credits: 3 }
    ],
    7: [
      { code: "UEE708", name: "Power Electronics and Drives", credits: 4 },
      { code: "UME722", name: "System Modelling and Simulation", credits: 3.5 },
      { code: "ELECTIVE-III", name: "Professional Elective III", credits: 3 },
      { code: "ELECTIVE-IV", name: "Professional Elective IV", credits: 3 },
      { code: "ELECTIVE-V", name: "Professional Elective V", credits: 3 },
      { code: "UMT893", name: "Capstone Project", credits: 8 }
    ],
    8: [
      { code: "UMT698", name: "Project Semester / Startup Semester", credits: 15 }
    ]
  },

  RAI: {
    1: [
      { code: "UPH013", name: "Physics", credits: 4.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UES102", name: "Manufacturing Processes", credits: 3 },
      { code: "UMA010", name: "Mathematics-I", credits: 3.5 }
    ],
    2: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA004", name: "Mathematics-II", credits: 3.5 }
    ],
    3: [
      { code: "UES009", name: "Mechanics", credits: 2.5 },
      { code: "UMA034", name: "Optimization Methods", credits: 4 },
      { code: "UMT308", name: "Theory of Machines", credits: 3.5 },
      { code: "URA301", name: "Smart Materials for Robotics", credits: 3 },
      { code: "UMT404", name: "Data Structures", credits: 3 },
      { code: "URA302", name: "Python Programming", credits: 3 },
      { code: "UTA030", name: "Engineering Design Project (Buggy)", credits: 3 },
      { code: "UTD003", name: "Aptitude Skills Building", credits: 2 }
    ],
    4: [
      { code: "UCS411", name: "Artificial Intelligence", credits: 4 },
      { code: "UMA011", name: "Numerical Analysis", credits: 4 },
      { code: "URA401", name: "Data Science", credits: 3.5 },
      { code: "URA402", name: "Robotics Sensors and Actuators", credits: 3 },
      { code: "UME405", name: "Computer Aided Design & Analysis", credits: 5 },
      { code: "UME518", name: "Introduction to Robotics", credits: 3.5 },
      { code: "UHU050", name: "Evolutionary Psychology", credits: 1 },
      { code: "ELECTIVE-I", name: "Professional Elective I", credits: 3 }
    ],
    5: [
      { code: "UTA025", name: "Innovation & Entrepreneurship", credits: 3 },
      { code: "URA501", name: "Applied Artificial Intelligence", credits: 4 },
      { code: "UML501", name: "Machine Learning", credits: 4 },
      { code: "UMT403", name: "Stress Analysis and Mechanical Design", credits: 4 },
      { code: "UMT802", name: "Industrial Automation", credits: 4 },
      { code: "UME725", name: "Robot Dynamics and Control", credits: 3.5 },
      { code: "GENERIC", name: "Generic Elective", credits: 2 }
    ],
    6: [
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "UEC702", name: "Microcontroller and Embedded Systems", credits: 4 },
      { code: "UMT503", name: "Automatic Control Systems", credits: 4 },
      { code: "UCS532", name: "Computer Vision", credits: 3 },
      { code: "URA601", name: "Robotic Systems Simulation", credits: 3 },
      { code: "UMT893", name: "Capstone Project (Start)", credits: 0, excludeFromGpa: true },
      { code: "ELECTIVE-II", name: "Professional Elective II", credits: 3 }
    ],
    7: [
      { code: "URA701", name: "Autonomous Systems and Machine Vision", credits: 3 },
      { code: "UME722", name: "System Modelling and Simulation", credits: 3.5 },
      { code: "ELECTIVE-III", name: "Professional Elective III", credits: 3 },
      { code: "ELECTIVE-IV", name: "Professional Elective IV", credits: 3 },
      { code: "ELECTIVE-V", name: "Professional Elective V", credits: 3 },
      { code: "UMT893", name: "Capstone Project (End)", credits: 8 }
    ],
    8: [
      { code: "UMT698", name: "Project / Internship / Start-up Semester", credits: 15 }
    ]
  },

  CIVIL: {
    1: [
      { code: "UPH013", name: "Applied Physics", credits: 4.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UES102", name: "Manufacturing Processes", credits: 3 },
      { code: "UMA022", name: "Calculus for Engineers", credits: 3.5 }
    ],
    2: [
      { code: "UCB009", name: "Applied Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving", credits: 4 },
      { code: "UES013", name: "Electrical & Electronics Engineering", credits: 4.5 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA023", name: "Differential Equations and Linear Algebra", credits: 3.5 }
    ],
    3: [
      { code: "UCE311", name: "Fluid Mechanics", credits: 4 },
      { code: "UCE306", name: "Architecture Drawing and Building Construction", credits: 3 },
      { code: "UCE308", name: "Building Materials", credits: 3 },
      { code: "UCE312", name: "Solid Mechanics", credits: 4 },
      { code: "UMA035", name: "Optimization Techniques", credits: 4 },
      { code: "UES012", name: "Engineering Materials", credits: 4.5 },
      { code: "UTD003", name: "Aptitude Skills Building", credits: 2 }
    ],
    4: [
      { code: "UCE303", name: "Structural Analysis", credits: 4.5 },
      { code: "UCE405", name: "Surveying", credits: 4.5 },
      { code: "UCE406", name: "Design of Concrete Structures", credits: 4 },
      { code: "UMA012", name: "Numerical and Statistical Computations", credits: 4 },
      { code: "UTA027", name: "Artificial Intelligence", credits: 3 },
      { code: "UHU050", name: "Evolutionary Psychology", credits: 1 }
    ],
    5: [
      { code: "UCE501", name: "Soil Mechanics", credits: 4.5 },
      { code: "UCE401", name: "Hydrology and Ground Water", credits: 3.5 },
      { code: "UCE511", name: "Transportation Engineering I", credits: 3.5 },
      { code: "UCE512", name: "Design of Steel Structures", credits: 3.5 },
      { code: "UCE513", name: "Construction Management", credits: 4 },
      { code: "UTA025", name: "Innovation and Entrepreneurship", credits: 3 },
      { code: "UCE592", name: "Survey Project", credits: 3 }
    ],
    6: [
      { code: "UCE614", name: "Hydraulic Engineering", credits: 4 },
      { code: "UCE605", name: "Transportation Engineering II", credits: 3.5 },
      { code: "UCE615", name: "Water and Waste Water Engineering", credits: 4 },
      { code: "UCE613", name: "Foundation Engineering", credits: 4 },
      { code: "ELECTIVE-I", name: "Professional Elective I", credits: 3.5 },
      { code: "UCE693", name: "Group Design Project", credits: 3 }
    ],
    7: [
      { code: "UCE799", name: "Project Semester", credits: 15 }
    ],
    8: [
      { code: "UCE809", name: "Seismic Resistant Design of Structures", credits: 3.5 },
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "ELECTIVE-II", name: "Professional Elective II", credits: 3.5 },
      { code: "ELECTIVE-III", name: "Professional Elective III", credits: 3.5 },
      { code: "GENERIC", name: "Generic Elective", credits: 2 },
      { code: "UCE892", name: "Capstone Project", credits: 8 }
    ]
  },

  CHEM: {
    1: [
      { code: "UPH004", name: "Applied Physics", credits: 4.5 },
      { code: "UTA003", name: "Computer Programming", credits: 4 },
      { code: "UEC001", name: "Electronic Engineering", credits: 4.5 },
      { code: "UTA015", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UMA010", name: "Mathematics I", credits: 3.5 }
    ],
    2: [
      { code: "UCB008", name: "Applied Chemistry", credits: 4.5 },
      { code: "UTA027", name: "Artificial Intelligence", credits: 4 },
      { code: "UEE001", name: "Electrical Engineering", credits: 4.5 },
      { code: "UEN002", name: "Energy and Environment", credits: 3 },
      { code: "UTA016", name: "Engineering Design Project I", credits: 3 },
      { code: "UMA004", name: "Mathematics II", credits: 3.5 },
      { code: "UES009", name: "Mechanics", credits: 2.5 }
    ],
    3: [
      { code: "UTA024", name: "Engineering Design Project II", credits: 3 },
      { code: "UTA026", name: "Manufacturing Processes", credits: 3 },
      { code: "UMA035", name: "Optimization Techniques", credits: 4 },
      { code: "UCH301", name: "Material and Energy Balances", credits: 3.5 },
      { code: "UCH302", name: "Process Fluid Mechanics", credits: 4.5 },
      { code: "UCH305", name: "Chemical Engineering Thermodynamics I", credits: 3.5 }
    ],
    4: [
      { code: "UES012", name: "Engineering Materials", credits: 4.5 },
      { code: "UMA011", name: "Numerical Analysis", credits: 4 },
      { code: "UCH408", name: "Chemical Engineering Thermodynamics II", credits: 3.5 },
      { code: "UCH402", name: "Heat Transfer", credits: 4.5 },
      { code: "UCH502", name: "Mass Transfer I", credits: 3.5 },
      { code: "UTA025", name: "Innovation & Entrepreneurship", credits: 3 }
    ],
    5: [
      { code: "UCH501", name: "Chemical Reaction Engineering I", credits: 4.5 },
      { code: "UCH401", name: "Fluid and Particle Mechanics", credits: 4.5 },
      { code: "UCH503", name: "Industrial Pollution Abatement", credits: 4.5 },
      { code: "UCH506", name: "Process Instrumentation and Control", credits: 4.5 },
      { code: "UCH405", name: "Energy Resources", credits: 4.5 },
      { code: "GENERIC", name: "Generic Elective", credits: 2 }
    ],
    6: [
      { code: "UCH601", name: "Chemical Reaction Engineering II", credits: 3.5 },
      { code: "UCH608", name: "Mass Transfer II", credits: 4.5 },
      { code: "UCH603", name: "Transport Phenomena", credits: 3.5 },
      { code: "UCH605", name: "Process Utility & Industrial Safety", credits: 3.5 },
      { code: "UCH802", name: "Process Modeling and Simulation", credits: 4 },
      { code: "UCH404", name: "Chemical Process Industries", credits: 3 },
      { code: "UCH893", name: "Capstone Project (Start)", credits: 0, excludeFromGpa: true }
    ],
    7: [
      { code: "UCH796", name: "Project Semester (Industry / Research)", credits: 15 }
    ],
    8: [
      { code: "UCH604", name: "Biochemical Engineering", credits: 4.5 },
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "UCH801", name: "Process Engineering & Plant Design", credits: 3.5 },
      { code: "UCH893", name: "Capstone Project", credits: 8 },
      { code: "ELECTIVE-III", name: "Professional Elective III", credits: 3 },
      { code: "ELECTIVE-IV", name: "Professional Elective IV", credits: 3 }
    ]
  },

  BIOTECH: {
    1: [
      { code: "UPH013", name: "Physics", credits: 4.5 },
      { code: "UES101", name: "Engineering Drawing", credits: 4 },
      { code: "UHU003", name: "Professional Communication", credits: 3 },
      { code: "UBT008", name: "Cell Biology and Genetics", credits: 3 },
      { code: "UMA010", name: "Mathematics-I (or UMA005 for NEET students)", credits: 3.5 }
    ],
    2: [
      { code: "UCB009", name: "Chemistry", credits: 4 },
      { code: "UES103", name: "Programming for Problem Solving", credits: 4 },
      { code: "UBT009", name: "Biochemistry-I", credits: 3 },
      { code: "UEN008", name: "Energy and Environment", credits: 2 },
      { code: "UMA004", name: "Mathematics-II (or UMA006 for NEET students)", credits: 3.5 },
      { code: "UBT202", name: "Microbiology", credits: 3 },
      { code: "UBT203", name: "Biochemistry and Microbiology Lab", credits: 2 }
    ],
    3: [
      { code: "UCH301", name: "Material and Energy Balances", credits: 3.5 },
      { code: "UBT308", name: "Food Science and Nutrition", credits: 3 },
      { code: "UBT309", name: "Immunotechnology", credits: 3 },
      { code: "UBT310", name: "Biochemistry-II", credits: 3 },
      { code: "UBT307", name: "Molecular Biology", credits: 3 },
      { code: "UPH012", name: "Biophysics and Biomaterials", credits: 3 },
      { code: "UTD002", name: "Employability Development Skills", credits: 2 },
      { code: "UBT311", name: "Molecular Biology, Food Science and Immunology Lab", credits: 2 }
    ],
    4: [
      { code: "UBT406", name: "Bioanalytical Techniques", credits: 3 },
      { code: "UBT408", name: "Genetic & Metabolic Engineering", credits: 3 },
      { code: "UBT409", name: "Animal Biotechnology", credits: 3 },
      { code: "UBT410", name: "Plant Biotechnology", credits: 3 },
      { code: "UTA027", name: "Artificial Intelligence", credits: 4 },
      { code: "UHU050", name: "Evolutionary Psychology", credits: 1 },
      { code: "UBT411", name: "Animal and Plant Biotechnology Lab", credits: 2 }
    ],
    5: [
      { code: "UBT515", name: "Biostatistics", credits: 2 },
      { code: "UBT516", name: "Bioinformatics", credits: 3 },
      { code: "UBT517", name: "Bioprocess Engineering", credits: 3.5 },
      { code: "UBT407", name: "Transducers and Biosensors", credits: 4 },
      { code: "UTA025", name: "Innovation and Entrepreneurship", credits: 3 },
      { code: "GENERIC", name: "Generic Elective", credits: 2 },
      { code: "ELECTIVE-I", name: "Professional Elective-I", credits: 3 },
      { code: "UBT518", name: "Biostatistics and Omics Lab", credits: 1.5 }
    ],
    6: [
      { code: "UHU005", name: "Humanities for Engineers", credits: 3 },
      { code: "UBT618", name: "Downstream Processing", credits: 3 },
      { code: "UBT619", name: "Pharmaceutical Technology", credits: 3 },
      { code: "UBT614", name: "Biosafety, Bioethics & IPR", credits: 2 },
      { code: "UBT891", name: "Capstone Project (Starts)", credits: 0, excludeFromGpa: true },
      { code: "ELECTIVE-II", name: "Professional Elective-II", credits: 3 },
      { code: "UBT615", name: "Journal Club", credits: 2 },
      { code: "UBT620", name: "Process Lab", credits: 2 }
    ],
    7: [
      { code: "UBT796", name: "Project Semester / Start-up Semester", credits: 15 }
    ],
    8: [
      { code: "UBT802", name: "Nanobiotechnology", credits: 3.5 },
      { code: "UBT832", name: "Concepts in Biomedical Instrumentation", credits: 4 },
      { code: "UBT610", name: "Industrial Biotechnology", credits: 3 },
      { code: "ELECTIVE-III", name: "Professional Elective-III", credits: 3 },
      { code: "ELECTIVE-IV", name: "Professional Elective-IV", credits: 3 },
      { code: "UBT891", name: "Capstone Project", credits: 8 }
    ]
  }
};

const BRANCH_META = {
  COE:     { emoji: "💻", name: "Computer Engineering", abbr: "COE" },
  COPC:    { emoji: "🖥️", name: "Computer Science & Engineering", abbr: "COPC" },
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
const LOCK_GRADE_OPTIONS = ["", "A+", "A", "A-", "B", "B-", "C", "D", "E", "F"];
const MAX_GP = 10;
const HISTORY_KEY = "thaparos-gpa-history-v3";
const THEME_KEY = "thaparos-theme";

let activeCalcMode = "sgpa";
let activeSubMode = { sgpa: "calc", cgpa: "calc" };
let currentCourses = [];
let semesterRows = [
  { sgpa: "", credits: "" },
  { sgpa: "", credits: "" }
];
let sgpaSolverLocks = [];
let toastTimer = null;

// Core DOM refs
const tabSgpa = document.getElementById("tabSgpa");
const tabCgpa = document.getElementById("tabCgpa");
const tabSubCalc = document.getElementById("tabSubCalc");
const tabSubPred = document.getElementById("tabSubPred");
const sgpaView = document.getElementById("sgpaView");
const cgpaView = document.getElementById("cgpaView");
const sgpaCalcPanel = document.getElementById("sgpaCalcPanel");
const sgpaPredPanel = document.getElementById("sgpaPredPanel");
const cgpaCalcPanel = document.getElementById("cgpaCalcPanel");
const cgpaPredPanel = document.getElementById("cgpaPredPanel");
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
const addSolverCourseBtn = document.getElementById("addSolverCourseBtn");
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
const mobileGpaBar = document.querySelector(".mobile-gpa-bar");
// CGPA Predictor DOM refs
const predictorHint = document.getElementById("predictorHint");
const predBranch = document.getElementById("predBranch");
const predCurrentSem = document.getElementById("predCurrentSem");
const predCurrentCgpa = document.getElementById("predCurrentCgpa");
const predTargetCgpa = document.getElementById("predTargetCgpa");
const predTargetSem = document.getElementById("predTargetSem");
const runMultiPredictBtn = document.getElementById("runMultiPredictBtn");
const multiPredictResult = document.getElementById("multiPredictResult");
const impossibleCard = document.getElementById("impossibleCard");
const impossibleSub = document.getElementById("impossibleSub");
const sadCatGif = impossibleCard?.querySelector(".sad-cat-gif");

// SGPA Solver DOM refs
const sgpaSolverRangeMeta = document.getElementById("sgpaSolverRangeMeta");
const sgpaSolverList = document.getElementById("sgpaSolverList");
const sgpaTargetInput = document.getElementById("sgpaTargetInput");
const solveSgpaBtn = document.getElementById("solveSgpaBtn");
const sgpaSolverResult = document.getElementById("sgpaSolverResult");
const sgpaImpossibleBox = document.getElementById("sgpaImpossibleBox");
const sgpaImpossibleSub = document.getElementById("sgpaImpossibleSub");
const sgpaSadCatGif = sgpaImpossibleBox?.querySelector(".solver-impossible-gif");

const SUN_SVG = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
const MOON_SVG = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const TRASH_SVG = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>`;

function toSafeNumber(val, fallback = 0) {
  const n = typeof val === "number" ? val : parseFloat(String(val ?? "").trim());
  return Number.isFinite(n) ? n : fallback;
}

function pointsToGrade(avg) {
  if (avg > 9.5) return "A";
  if (avg > 8.5) return "A-";
  if (avg > 7.5) return "B";
  if (avg > 6.5) return "B-";
  if (avg > 5.0) return "C";
  if (avg > 3.0) return "D";
  if (avg > 1.0) return "E";
  return "F";
}

function sumSchemeCredits(branch, startSem, endSem) {
  const data = COURSE_DATA[branch];
  if (!data) return { credits: 0, missingSems: [] };
  let credits = 0;
  const missingSems = [];
  for (let s = startSem; s <= endSem; s += 1) {
    const courses = data[s];
    if (!Array.isArray(courses) || courses.length === 0) {
      missingSems.push(s);
      continue;
    }
    for (const c of courses) {
      if (c.excludeFromGpa) continue;
      credits += toSafeNumber(c.credits, 0);
    }
  }
  return { credits, missingSems };
}

function showImpossibleCard(message) {
  if (!impossibleCard || !impossibleSub) return;
  impossibleSub.textContent = message;
  impossibleCard.classList.remove("hidden");
}

function hideImpossibleCard() {
  impossibleCard?.classList.add("hidden");
}

function showSgpaImpossible(message) {
  if (!sgpaImpossibleBox || !sgpaImpossibleSub) return;
  sgpaImpossibleSub.textContent = message;
  sgpaImpossibleBox.classList.remove("hidden");
}

function hideSgpaImpossible() {
  sgpaImpossibleBox?.classList.add("hidden");
}

function resetPredictorDefaults() {
  if (predBranch) predBranch.value = "";
  if (predCurrentSem) predCurrentSem.value = "";
  if (predCurrentCgpa) predCurrentCgpa.value = "";
  if (predTargetCgpa) predTargetCgpa.value = "";
  if (predTargetSem) predTargetSem.value = "";
  if (predictorHint) predictorHint.textContent = "5 inputs";
  multiPredictResult?.classList.add("hidden");
  hideImpossibleCard();
}

function init() {
  branchSelect.value = "";
  semesterSelect.value = "";
  populateSemesters();
  currentCourses = [];
  courseSummaryTitle.textContent = "Select a branch & semester";
  renderCourses();
  renderSemesters();
  resetPredictorDefaults();
  updateHistoryBadge();
  bindEvents();
  initTheme();
  setCalcMode("sgpa");
}

function syncSubTabPanels() {
  const isSgpa = activeCalcMode === "sgpa";
  const currentSub = isSgpa ? activeSubMode.sgpa : activeSubMode.cgpa;
  const isCalc = currentSub !== "pred";

  sgpaCalcPanel?.classList.toggle("hidden", !(isSgpa && isCalc));
  sgpaPredPanel?.classList.toggle("hidden", !(isSgpa && !isCalc));

  cgpaCalcPanel?.classList.toggle("hidden", !(!isSgpa && isCalc));
  cgpaPredPanel?.classList.toggle("hidden", !(!isSgpa && !isCalc));

  tabSubCalc?.classList.toggle("active", isCalc);
  tabSubPred?.classList.toggle("active", !isCalc);
  tabSubCalc?.setAttribute("aria-selected", String(isCalc));
  tabSubPred?.setAttribute("aria-selected", String(!isCalc));

  if (tabSubCalc) tabSubCalc.textContent = isSgpa ? "SGPA Calculator " : "CGPA Calculator ";
  if (tabSubPred) tabSubPred.textContent = isSgpa ? "SGPA Predictor" : "CGPA Predictor";

  mobileGpaBar?.classList.toggle("hidden", !isCalc);
}

function setSubMode(sub, targetMode = activeCalcMode) {
  const mode = targetMode === "cgpa" ? "cgpa" : "sgpa";
  activeSubMode[mode] = sub === "pred" ? "pred" : "calc";
  syncSubTabPanels();
}

function setCalcMode(mode) {
  activeCalcMode = mode === "cgpa" ? "cgpa" : "sgpa";
  const isSgpa = activeCalcMode === "sgpa";

  activeSubMode.sgpa = "calc";
  activeSubMode.cgpa = "calc";

  tabSgpa.classList.toggle("active", isSgpa);
  tabCgpa.classList.toggle("active", !isSgpa);
  tabSgpa.setAttribute("aria-selected", String(isSgpa));
  tabCgpa.setAttribute("aria-selected", String(!isSgpa));

  sgpaView.classList.toggle("hidden", !isSgpa);
  cgpaView.classList.toggle("hidden", isSgpa);

  readoutLabel.textContent = isSgpa ? "Current SGPA" : "Current CGPA";
  mobileLabel.textContent = isSgpa ? "Current SGPA" : "Current CGPA";

  syncSubTabPanels();
  recalculate();
}

function populateSemesters() {
  const branch = branchSelect.value;
  const prevSem = semesterSelect.value;

  const sems = branch && COURSE_DATA[branch]
    ? Object.keys(COURSE_DATA[branch])
    : ["1", "2", "3", "4", "5", "6", "7", "8"];

  semesterSelect.innerHTML =
    `<option value="">Select semester</option>` +
    sems.map((sem) => `<option value="${sem}">Sem ${sem}</option>`).join("");

  if (prevSem && sems.includes(prevSem)) {
    semesterSelect.value = prevSem;
  } else {
    semesterSelect.value = "";
  }
}

function loadPreset() {
  const branch = branchSelect.value;
  const sem = semesterSelect.value;
  if (!branch || !sem || !COURSE_DATA[branch]?.[sem]) {
    currentCourses = [];
    courseSummaryTitle.textContent = sem
      ? `Sem ${sem} • Select a branch`
      : "Select a branch & semester";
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
  courseSummaryTitle.textContent = `${formatBranchLabel(branch)} • Sem ${sem}`;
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
    const crVal = toSafeNumber(course.credits, 0);

    row.innerHTML = `
      <input class="course-code-input" type="text" value="${escapeAttr(course.code)}" placeholder="CODE" data-idx="${idx}" data-field="code" />
      <input class="course-name-input" type="text" value="${escapeAttr(course.name)}" placeholder="Course Name" data-idx="${idx}" data-field="name" />
      <input class="course-credit-input mono" type="number" step="0.5" min="0" value="${crVal}" data-idx="${idx}" data-field="credits" />
      <select class="course-grade-select" data-idx="${idx}" data-field="grade">${gradeOptionsHtml}</select>
      <button class="delete-btn" type="button" title="Remove course" data-del="${idx}">${TRASH_SVG}</button>
    `;
    coursesList.appendChild(row);
  });
  syncSgpaSolverFromCourses();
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

function getCgpaStatsFromRows() {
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

  const cgpa = filledSems > 0 && semCredits > 0 ? weightedSum / semCredits : 0;
  return { filledSems, semCredits, cgpa };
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

  const cgpaStats = getCgpaStatsFromRows();
  const cgpaFormatted = cgpaStats.cgpa.toFixed(2);
  const cgpaMeta = `${cgpaStats.filledSems} sems • ${cgpaStats.semCredits.toFixed(1)} cr`;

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

function runMultiSemPrediction() {
  const branch = predBranch?.value || "";
  const doneSem = Number(predCurrentSem?.value || 0);
  const targetSem = Number(predTargetSem?.value || 0);
  const currentCgpa = parseFloat(predCurrentCgpa?.value);
  const targetCgpa = parseFloat(predTargetCgpa?.value);

  if (!branch || !COURSE_DATA[branch]) {
    showToast("Select a branch");
    return;
  }
  if (!doneSem || !targetSem || targetSem <= doneSem) {
    showToast("Target semester must be after completed semesters");
    return;
  }
  if (!Number.isFinite(currentCgpa) || currentCgpa < 0 || currentCgpa > 10) {
    showToast("Enter current CGPA");
    return;
  }
  if (!Number.isFinite(targetCgpa) || targetCgpa < 0 || targetCgpa > 10) {
    showToast("Enter target CGPA");
    return;
  }

  const doneScheme = sumSchemeCredits(branch, 1, doneSem);
  const remScheme = sumSchemeCredits(branch, doneSem + 1, targetSem);

  if (doneScheme.credits <= 0 || remScheme.credits <= 0) {
    showToast("Missing credit data for those semesters");
    return;
  }

  const totalCredits = doneScheme.credits + remScheme.credits;
  const maxPossibleCgpa = (currentCgpa * doneScheme.credits + remScheme.credits * MAX_GP) / totalCredits;
  const roundedMaxCgpa = Number(maxPossibleCgpa.toFixed(2));
  const roundedTargetCgpa = Number(targetCgpa.toFixed(2));
  const requiredAvgSgpa = (targetCgpa * totalCredits - currentCgpa * doneScheme.credits) / remScheme.credits;
  const remCount = targetSem - doneSem;

  multiPredictResult.classList.remove("hidden");
  predictorHint.textContent = remScheme.missingSems.length
    ? `Missing sem ${remScheme.missingSems.join(", ")}`
    : `${remCount} sems left`;

  if (roundedTargetCgpa > roundedMaxCgpa) {
    multiPredictResult.innerHTML = `
      <div><strong>Not possible</strong> — max reachable CGPA is <span class="mono">${roundedMaxCgpa.toFixed(2)}</span>.</div>
    `;
    showImpossibleCard(`Max possible CGPA with 10.00s: ${roundedMaxCgpa.toFixed(2)}`);
    return;
  }

  hideImpossibleCard();

  if (requiredAvgSgpa <= 0) {
    multiPredictResult.innerHTML = `
      <div><strong>Possible</strong> — already above <span class="mono">${roundedTargetCgpa.toFixed(2)}</span>.</div>
    `;
    return;
  }

  const clampedAvg = Math.min(MAX_GP, requiredAvgSgpa);
  multiPredictResult.innerHTML = `
    <div><strong>Possible</strong> — need <span class="mono">${clampedAvg.toFixed(2)}</span> avg SGPA per semester across ${remCount} semesters.</div>
  `;
}

function courseKey(c, fallbackIdx = 0) {
  return `${String(c.code || "").trim()}::${String(c.name || "").trim()}::${fallbackIdx}`;
}

function syncSgpaSolverFromCourses() {
  const prevByKey = new Map(
    sgpaSolverLocks.map((item, idx) => [item._key || courseKey(item, idx), item.lockedGrade])
  );

  sgpaSolverLocks = currentCourses
    .filter((c) => !c.excludeFromGpa)
    .map((c, i) => {
      const key = courseKey(c, i);
      return {
        _key: key,
        code: c.code || `C${i + 1}`,
        name: c.name || "Course",
        credits: toSafeNumber(c.credits, 0),
        lockedGrade: prevByKey.get(key) ?? ""
      };
    });

  renderSgpaSolver();
}

function renderSgpaSolver() {
  if (!sgpaSolverList) return;
  sgpaSolverList.innerHTML = "";

  if (!sgpaSolverLocks.length) {
    if (sgpaSolverRangeMeta) sgpaSolverRangeMeta.textContent = "Range: --";
    sgpaSolverResult?.classList.add("hidden");
    hideSgpaImpossible();
    return;
  }

  sgpaSolverLocks.forEach((course, idx) => {
    const row = document.createElement("div");
    row.className = "sgpa-solver-row";

    const optionsHtml = LOCK_GRADE_OPTIONS.map((g) => {
      const label = g === "" ? "Predict" : `${g} (${GRADE_POINTS[g]})`;
      return `<option value="${g}" ${course.lockedGrade === g ? "selected" : ""}>${label}</option>`;
    }).join("");

    row.innerHTML = `
      <input class="solver-code-input mono" type="text" value="${escapeAttr(course.code)}" placeholder="CODE" data-solver-idx="${idx}" data-solver-field="code" />
      <input class="solver-name-input" type="text" value="${escapeAttr(course.name)}" placeholder="Course Name" data-solver-idx="${idx}" data-solver-field="name" />
      <input class="solver-credit-input mono" type="number" step="0.5" min="0" value="${toSafeNumber(course.credits, 0)}" data-solver-idx="${idx}" data-solver-field="credits" aria-label="Credits" />
      <select class="mono" data-lock-idx="${idx}">${optionsHtml}</select>
      <span class="mono solver-pill" data-lock-out="${idx}">${course.lockedGrade || "Free"}</span>
      <button class="delete-btn solver-del-btn" type="button" title="Remove course" data-solver-del="${idx}">${TRASH_SVG}</button>
    `;
    sgpaSolverList.appendChild(row);
  });

  updateSgpaRange();
}

function updateSgpaRange() {
  if (!sgpaSolverRangeMeta) return;
  if (!sgpaSolverLocks.length) {
    sgpaSolverRangeMeta.textContent = "Range: --";
    return;
  }

  const totalCredits = sgpaSolverLocks.reduce((s, c) => s + toSafeNumber(c.credits, 0), 0);
  let lockedPoints = 0;
  let freeCredits = 0;

  for (const c of sgpaSolverLocks) {
    const cr = toSafeNumber(c.credits, 0);
    if (c.lockedGrade && GRADE_POINTS[c.lockedGrade] != null) {
      lockedPoints += cr * GRADE_POINTS[c.lockedGrade];
    } else {
      freeCredits += cr;
    }
  }

  const minSgpa = totalCredits > 0 ? lockedPoints / totalCredits : 0;
  const maxSgpa = totalCredits > 0 ? (lockedPoints + freeCredits * MAX_GP) / totalCredits : 0;
  sgpaSolverRangeMeta.textContent = `Range: ${minSgpa.toFixed(2)} – ${maxSgpa.toFixed(2)}`;
}

function solveSgpaGrades() {
  if (!sgpaSolverLocks.length) {
    showToast("Pick a branch and semester first");
    return;
  }

  const targetSgpa = parseFloat(sgpaTargetInput?.value);
  if (!Number.isFinite(targetSgpa) || targetSgpa < 0 || targetSgpa > 10) {
    showToast("Enter target SGPA");
    return;
  }

  const totalCredits = sgpaSolverLocks.reduce((s, c) => s + toSafeNumber(c.credits, 0), 0);
  let lockedPoints = 0;
  const free = [];

  sgpaSolverLocks.forEach((c, idx) => {
    const cr = toSafeNumber(c.credits, 0);
    if (c.lockedGrade && GRADE_POINTS[c.lockedGrade] != null) {
      lockedPoints += cr * GRADE_POINTS[c.lockedGrade];
    } else {
      free.push({ ...c, credits: cr, idx });
    }
  });

  const freeCredits = free.reduce((s, c) => s + c.credits, 0);
  const neededPoints = targetSgpa * totalCredits - lockedPoints;
  const maxPossibleSgpa = totalCredits > 0 ? (lockedPoints + freeCredits * MAX_GP) / totalCredits : 0;
  const roundedMaxSgpa = Number(maxPossibleSgpa.toFixed(2));
  const roundedTargetSgpa = Number(targetSgpa.toFixed(2));

  sgpaSolverResult.classList.remove("hidden");

  if (roundedTargetSgpa > roundedMaxSgpa) {
    sgpaSolverResult.innerHTML = `
      <div><strong>Not possible</strong> — max SGPA with current locks is <span class="mono">${roundedMaxSgpa.toFixed(2)}</span>.</div>
    `;
    showSgpaImpossible(`Max SGPA with current locks: ${roundedMaxSgpa.toFixed(2)}`);
    return;
  }

  hideSgpaImpossible();

  const avgNeeded = freeCredits > 0 ? Math.max(0, Math.min(MAX_GP, neededPoints / freeCredits)) : 0;
  const neededGrade = pointsToGrade(avgNeeded);

  sgpaSolverList.querySelectorAll("[data-lock-out]").forEach((el) => {
    const idx = Number(el.dataset.lockOut);
    const c = sgpaSolverLocks[idx];
    if (!c) return;
    el.textContent = c.lockedGrade ? `Lock ${c.lockedGrade}` : `Need ${neededGrade}`;
  });

  sgpaSolverResult.innerHTML = neededPoints <= 0
    ? `<div>Already cleared <span class="mono">${roundedTargetSgpa.toFixed(2)}</span> with locked grades.</div>`
    : `<div>Need at least <strong class="mono">${neededGrade}</strong> avg (<span class="mono">${avgNeeded.toFixed(2)}</span>) in the remaining subjects.</div>`;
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
  tabSubCalc?.addEventListener("click", () => setSubMode("calc"));
  tabSubPred?.addEventListener("click", () => setSubMode("pred"));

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
    if (field === "credits" || field === "code" || field === "name") {
      syncSgpaSolverFromCourses();
    }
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

  addSolverCourseBtn?.addEventListener("click", () => {
    const newCourse = { code: "NEW", name: "Custom Course", credits: 3.0, grade: "A+" };
    currentCourses.push(newCourse);
    sgpaSolverLocks.push({
      _key: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      code: newCourse.code,
      name: newCourse.name,
      credits: newCourse.credits,
      lockedGrade: ""
    });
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

  runMultiPredictBtn?.addEventListener("click", runMultiSemPrediction);
  solveSgpaBtn?.addEventListener("click", solveSgpaGrades);

  sgpaSolverList?.addEventListener("input", (e) => {
    const inp = e.target.closest("[data-solver-idx]");
    if (!inp) return;
    const idx = Number(inp.dataset.solverIdx);
    const field = inp.dataset.solverField;
    const item = sgpaSolverLocks[idx];
    if (!item || !field) return;

    item[field] = field === "credits"
      ? (inp.value === "" ? 0 : toSafeNumber(inp.value, 0))
      : inp.value;

    const nonExcluded = currentCourses.filter((c) => !c.excludeFromGpa);
    const matchingCourse = nonExcluded[idx];
    if (matchingCourse) {
      matchingCourse[field] = item[field];
      const courseIdx = currentCourses.indexOf(matchingCourse);
      const calcInput = coursesList.querySelector(`[data-idx="${courseIdx}"][data-field="${field}"]`);
      if (calcInput && calcInput.value !== String(item[field])) {
        calcInput.value = String(item[field]);
      }
      recalculate();
    }
    updateSgpaRange();
  });

  sgpaSolverList?.addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-solver-del]");
    if (!delBtn) return;
    const idx = Number(delBtn.dataset.solverDel);
    if (!Number.isInteger(idx) || !sgpaSolverLocks[idx]) return;

    const nonExcludedIndices = currentCourses
      .map((c, i) => (!c.excludeFromGpa ? i : -1))
      .filter((i) => i !== -1);
    const courseIdx = nonExcludedIndices[idx];
    sgpaSolverLocks.splice(idx, 1);
    if (courseIdx !== undefined) {
      currentCourses.splice(courseIdx, 1);
    }
    renderCourses();
  });

  sgpaSolverList?.addEventListener("change", (e) => {
    const sel = e.target.closest("[data-lock-idx]");
    if (!sel) return;
    const idx = Number(sel.dataset.lockIdx);
    if (!sgpaSolverLocks[idx]) return;
    sgpaSolverLocks[idx].lockedGrade = sel.value;
    const outEl = sgpaSolverList.querySelector(`[data-lock-out="${idx}"]`);
    if (outEl) outEl.textContent = sel.value || "Free";
    updateSgpaRange();
  });

  const attachGifFallback = (img) => {
    if (!img) return;
    img.addEventListener("error", () => {
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = "1";
        img.src = "./assets/standing-kitty.gif";
      }
    }, { once: true });
  };
  attachGifFallback(sadCatGif);
  attachGifFallback(sgpaSadCatGif);

  saveBtn.addEventListener("click", () => {
    recalculate();
    const items = getHistory();
    const isSgpa = activeCalcMode === "sgpa";
    const branchLabel = branchSelect.value ? formatBranchLabel(branchSelect.value) : "No Branch";
    const semLabel = semesterSelect.value ? `Sem ${semesterSelect.value}` : "Custom";
    items.unshift({
      id: Date.now(),
      mode: activeCalcMode,
      label: isSgpa
        ? `SGPA • ${branchLabel} • ${semLabel}`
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
      const branch = branchSelect.value;
      const sem = semesterSelect.value;

      sgpaSolverLocks = [];
      if (sgpaTargetInput) sgpaTargetInput.value = "";
      sgpaSolverResult?.classList.add("hidden");
      hideSgpaImpossible();

      if (branch && sem && COURSE_DATA[branch]?.[sem]) {
        loadPreset();
        showToast("Reset course edits");
      } else {
        currentCourses.forEach((c) => {
          c.grade = "A+";
        });
        renderCourses();
        showToast("Reset grades");
      }
    } else {
      semesterRows.forEach((r) => {
        r.sgpa = "";
        r.credits = "";
      });
      renderSemesters();
      multiPredictResult?.classList.add("hidden");
      hideImpossibleCard();
      if (predictorHint) predictorHint.textContent = "5 inputs";
      showToast("Reset CGPA values");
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
      courseSummaryTitle.textContent = `${formatBranchLabel(entry.branch)} • Sem ${entry.semester}`;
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