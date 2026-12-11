require('dotenv').config();
const bcrypt = require('bcrypt');
const {
  sequelize, User, Department, Option, Project,
  SupervisorAssignment, ProgressUpdate, Feedback, Message
} = require('../models');

const PASSWORD = 'Test@12345';
const date = (daysAgo) => new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

(async () => {
  try {
    await sequelize.authenticate();
    const passwordHash = await bcrypt.hash(PASSWORD, 12);

    const departments = [
      ['ICT', 'Information and Communication Technology'],
      ['BUS', 'Business Studies'],
      ['ENG', 'Engineering']
    ];
    for (const [DepartmentCode, DepartmentName] of departments) {
      await Department.findOrCreate({ where: { DepartmentCode }, defaults: { DepartmentName } });
    }

    const options = [
      ['IT', 'Information Technology', 'ICT'],
      ['CS', 'Computer Science', 'ICT'],
      ['NET', 'Networking', 'ICT'],
      ['ACC', 'Accounting', 'BUS'],
      ['ELC', 'Electrical Engineering', 'ENG']
    ];
    for (const [OptionCode, OptionName, DepartmentCode] of options) {
      await Option.findOrCreate({ where: { OptionCode }, defaults: { OptionName, DepartmentCode } });
    }

    const users = [
      ['ADMIN001', 'System', 'Administrator', 'admin@rpmusanze.ac.rw', '0788000001', 'admin', null, 'Male'],
      ['COORD001', 'Alice', 'Mukamana', 'alice.coordinator@example.com', '0788000002', 'coordinator', 'IT', 'Female'],
      ['COORD002', 'Eric', 'Niyonzima', 'eric.coordinator@example.com', '0788000003', 'coordinator', 'CS', 'Male'],
      ['SUP001', 'Jean', 'Uwimana', 'jean.supervisor@example.com', '0788000004', 'supervisor', 'IT', 'Male'],
      ['SUP002', 'Grace', 'Ingabire', 'grace.supervisor@example.com', '0788000005', 'supervisor', 'CS', 'Female'],
      ['SUP003', 'Patrick', 'Habimana', 'patrick.supervisor@example.com', '0788000006', 'supervisor', 'NET', 'Male'],
      ['RP23IT001', 'David', 'Mugisha', 'david.student@example.com', '0788111001', 'student', 'IT', 'Male'],
      ['RP23IT002', 'Sarah', 'Uwase', 'sarah.student@example.com', '0788111002', 'student', 'IT', 'Female'],
      ['RP23CS003', 'Kevin', 'Nkurunziza', 'kevin.student@example.com', '0788111003', 'student', 'CS', 'Male'],
      ['RP23NET004', 'Diane', 'Nyirahabimana', 'diane.student@example.com', '0788111004', 'student', 'NET', 'Female'],
      ['RP23IT005', 'Samuel', 'Nsengimana', 'samuel.student@example.com', '0788111005', 'student', 'IT', 'Male'],
      ['RP23CS006', 'Olive', 'Umutoni', 'olive.student@example.com', '0788111006', 'student', 'CS', 'Female'],
      ['RP23ACC007', 'Emmanuel', 'Twagirayezu', 'emmanuel.student@example.com', '0788111007', 'student', 'ACC', 'Male'],
      ['RP23ELC008', 'Beata', 'Iradukunda', 'beata.student@example.com', '0788111008', 'student', 'ELC', 'Female']
    ];
    for (const [StudentRegNumber, FirstName, LastName, Email, PhoneNumber, Role, OptionCode, Gender] of users) {
      await User.findOrCreate({
        where: { StudentRegNumber },
        defaults: { FirstName, LastName, Email, PhoneNumber, Role, OptionCode, Gender, PasswordHash: passwordHash, IsActive: true }
      });
    }

    const projects = [
      {
        ProjectCode: 'FYP-2025-001', ProjectName: 'Online Student Attendance Management System',
        ProjectProblems: 'The college records student attendance manually using paper registers. This process is slow, records can be lost, and preparing attendance reports takes a long time.',
        ProjectSolutions: 'Develop a web-based attendance platform where lecturers record attendance, students view their records, and administrators generate reports.',
        ProjectAbstract: 'This project develops an online student attendance management platform for a college. It provides lecturer, student and administrator accounts, attendance recording, searchable records and downloadable reports.',
        StudentRegNumber: 'RP23IT001', OptionCode: 'IT', ProjectStatus: 'Completed', IsPublished: true, CoordinatorRegNumber: 'COORD001', SubmittedAt: date(240), ApprovedAt: date(220), CompletedAt: date(15)
      },
      {
        ProjectCode: 'FYP-2025-002', ProjectName: 'Library Book Borrowing and Tracking System',
        ProjectProblems: 'The library uses notebooks to register borrowed books. Staff struggle to know which books are available, overdue loans are difficult to identify, and searching borrowing history takes time.',
        ProjectSolutions: 'Create a digital library system to register books, manage borrowing and returns, calculate due dates, and notify librarians about overdue books.',
        ProjectAbstract: 'A web application for managing library books and borrowing transactions. Librarians maintain book records, register borrowers, track returns and view overdue-loan reports.',
        StudentRegNumber: 'RP23CS003', OptionCode: 'CS', ProjectStatus: 'Approved', IsPublished: true, CoordinatorRegNumber: 'COORD002', SubmittedAt: date(210), ApprovedAt: date(190)
      },
      {
        ProjectCode: 'FYP-2025-003', ProjectName: 'College Hostel Allocation Management System',
        ProjectProblems: 'Hostel room allocation is handled using paper lists and spreadsheets. This can cause duplicate room assignments, slow communication and difficulty checking room availability.',
        ProjectSolutions: 'Build a centralized system for managing hostel rooms, student applications, allocation decisions and occupancy reports.',
        ProjectAbstract: 'The project proposes a hostel allocation application that stores room information, receives student applications, supports allocation by authorized staff and displays occupancy information.',
        StudentRegNumber: 'RP23IT002', OptionCode: 'IT', ProjectStatus: 'In Progress', IsPublished: false, CoordinatorRegNumber: 'COORD001', SubmittedAt: date(160), ApprovedAt: date(140)
      },
      {
        ProjectCode: 'FYP-2025-004', ProjectName: 'Network Monitoring and Fault Reporting Dashboard',
        ProjectProblems: 'Network technicians do not have one dashboard for recording network faults and tracking their resolution. Fault reports are sometimes delayed or incomplete.',
        ProjectSolutions: 'Develop a dashboard for registering network devices, reporting connectivity incidents, assigning technicians and tracking fault resolution.',
        ProjectAbstract: 'A network support dashboard that helps technicians record network devices and incidents, monitor fault status and prepare service reports for an institution.',
        StudentRegNumber: 'RP23NET004', OptionCode: 'NET', ProjectStatus: 'Approved', IsPublished: true, CoordinatorRegNumber: 'COORD001', SubmittedAt: date(130), ApprovedAt: date(110)
      },
      {
        ProjectCode: 'FYP-2026-001', ProjectName: 'Web-Based Student Attendance Tracking Platform',
        ProjectProblems: 'Student attendance is recorded manually in classroom registers. Manual recording consumes teaching time, makes it difficult to find absent students, and complicates the preparation of attendance summaries.',
        ProjectSolutions: 'Create a web-based student attendance tracking platform that allows lecturers to record attendance, students to view attendance history and administrators to produce attendance reports.',
        ProjectAbstract: 'This proposal presents a web-based platform for tracking student attendance in a college. The platform will support user accounts, class attendance recording, attendance history and report generation. The goal is to reduce paperwork and improve access to accurate attendance information.',
        StudentRegNumber: 'RP23IT005', OptionCode: 'IT', ProjectStatus: 'Pending', IsPublished: false, SubmittedAt: date(4)
      },
      {
        ProjectCode: 'FYP-2026-002', ProjectName: 'Digital Marketplace for Local Farmers',
        ProjectProblems: 'Small-scale farmers have difficulty finding customers beyond their local markets. Buyers also lack a reliable way to compare available agricultural products and contact farmers.',
        ProjectSolutions: 'Build an online marketplace where farmers publish products and prices, buyers search listings and contact sellers, and administrators manage user reports.',
        ProjectAbstract: 'The proposed marketplace connects local farmers with potential buyers through product listings, search, seller profiles and basic order enquiries. It aims to improve product visibility and communication between farmers and customers.',
        StudentRegNumber: 'RP23CS006', OptionCode: 'CS', ProjectStatus: 'Pending', IsPublished: false, SubmittedAt: date(2)
      },
      {
        ProjectCode: 'FYP-2026-003', ProjectName: 'Smart Electricity Usage Monitoring System',
        ProjectProblems: 'Households often receive electricity bills without having an easy way to monitor daily consumption or identify unusual increases in usage.',
        ProjectSolutions: 'Develop a monitoring dashboard that records electricity readings, displays consumption trends and provides alerts when usage exceeds a configured threshold.',
        ProjectAbstract: 'This project focuses on an electricity usage monitoring solution. It presents consumption information through charts and summaries and helps users understand changes in their electricity usage over time.',
        StudentRegNumber: 'RP23ELC008', OptionCode: 'ELC', ProjectStatus: 'Changes Requested', IsPublished: false, CoordinatorRegNumber: 'COORD002', CoordinatorComment: 'Please clarify the hardware or data source and explain how readings will be collected.', SubmittedAt: date(8)
      },
      {
        ProjectCode: 'FYP-2026-004', ProjectName: 'Personal Expense Tracking Application',
        ProjectProblems: 'Students who record expenses on paper often lose track of their spending and cannot easily summarize expenses by category or month.',
        ProjectSolutions: 'Create a mobile-friendly expense tracker where users record income and expenses, categorize transactions and view monthly summaries.',
        ProjectAbstract: 'A personal finance tracking application that helps users record transactions, organize spending categories and review monthly financial summaries.',
        StudentRegNumber: 'RP23ACC007', OptionCode: 'ACC', ProjectStatus: 'Rejected', IsPublished: false, CoordinatorRegNumber: 'COORD002', CoordinatorComment: 'The proposal needs a clearer scope and a stronger explanation of its unique contribution.', SubmittedAt: date(30)
      }
    ];
    for (const p of projects) {
      const [record, created] = await Project.findOrCreate({ where: { ProjectCode: p.ProjectCode }, defaults: p });
      if (!created) await record.update(p);
    }

    const assignments = [
      ['FYP-2025-001', 'SUP001', 'COORD001'],
      ['FYP-2025-002', 'SUP002', 'COORD002'],
      ['FYP-2025-003', 'SUP001', 'COORD001'],
      ['FYP-2025-004', 'SUP003', 'COORD001']
    ];
    for (const [ProjectCode, SupervisorRegNumber, AssignedBy] of assignments) {
      await SupervisorAssignment.findOrCreate({ where: { ProjectCode, SupervisorRegNumber }, defaults: { AssignedBy, AssignedAt: date(100) } });
    }

    const progress = [
      ['FYP-2025-003', 'RP23IT002', 'Requirements analysis completed', 'Interviewed hostel staff and documented room allocation, student application and reporting requirements.'],
      ['FYP-2025-003', 'RP23IT002', 'Database design completed', 'Prepared the initial database tables for students, rooms, applications and allocations.'],
      ['FYP-2025-004', 'RP23NET004', 'Prototype dashboard', 'Created the first dashboard screens and a draft incident reporting workflow.'],
      ['FYP-2025-001', 'RP23IT001', 'Final testing completed', 'Tested attendance recording, report generation and role-based access before final submission.']
    ];
    for (const [ProjectCode, StudentRegNumber, Title, Description] of progress) {
      await ProgressUpdate.findOrCreate({ where: { ProjectCode, StudentRegNumber, Title }, defaults: { Description, SubmittedAt: date(12) } });
    }

    const feedback = [
      ['FYP-2025-003', 'SUP001', 'Good progress. Add validation to prevent assigning the same room to two students for overlapping periods.'],
      ['FYP-2025-004', 'SUP003', 'The incident workflow is clear. Include severity levels and a way to record the resolution date.'],
      ['FYP-2025-001', 'SUP001', 'The final report should explain the testing approach and include screenshots of the main workflows.']
    ];
    for (const [ProjectCode, AuthorRegNumber, FeedbackText] of feedback) {
      await Feedback.findOrCreate({ where: { ProjectCode, AuthorRegNumber, FeedbackText }, defaults: { CreatedAt: date(7) } });
    }

    const messages = [
      ['FYP-2025-003', 'RP23IT002', 'SUP001', 'Hello, I have completed the database design. Could you review the room allocation relationships?'],
      ['FYP-2025-003', 'SUP001', 'RP23IT002', 'Yes. Please also add a constraint or validation to prevent duplicate room allocation.'],
      ['FYP-2025-004', 'RP23NET004', 'SUP003', 'I have uploaded the first dashboard prototype for your review.']
    ];
    for (const [ProjectCode, SenderRegNumber, ReceiverRegNumber, MessageText] of messages) {
      await Message.findOrCreate({ where: { ProjectCode, SenderRegNumber, ReceiverRegNumber, MessageText }, defaults: { SentAt: date(5), IsRead: false } });
    }

    console.log('\nDEMO DATA READY');
    console.log(`Shared test password for all demo accounts: ${PASSWORD}`);
    console.log('Admin: ADMIN001 | Coordinator: COORD001 / COORD002');
    console.log('Supervisors: SUP001, SUP002, SUP003');
    console.log('Students: RP23IT001, RP23IT002, RP23CS003, RP23NET004, RP23IT005, RP23CS006, RP23ACC007, RP23ELC008');
    console.log('Tip: Sign in as COORD001 and open FYP-2026-001 similarity report to compare it with the completed attendance project.');
    await sequelize.close();
  } catch (error) {
    console.error('Demo seed failed:', error);
    await sequelize.close();
    process.exit(1);
  }
})();
