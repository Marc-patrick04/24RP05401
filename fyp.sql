-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 11, 2026 at 12:46 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `ffyp`
--

-- --------------------------------------------------------

--
-- Table structure for table `departments`
--

CREATE TABLE `departments` (
  `DepartmentCode` varchar(20) NOT NULL,
  `DepartmentName` varchar(120) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `departments`
--

INSERT INTO `departments` (`DepartmentCode`, `DepartmentName`, `createdAt`, `updatedAt`) VALUES
('BUS', 'Business Studies', '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('ENG', 'Engineering', '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('ICT', 'Information and Communication Technology', '2026-12-09 16:38:33', '2026-12-09 16:38:33');

-- --------------------------------------------------------

--
-- Table structure for table `feedback`
--

CREATE TABLE `feedback` (
  `FeedbackID` int(11) NOT NULL,
  `ProjectCode` varchar(30) NOT NULL,
  `AuthorRegNumber` varchar(30) NOT NULL,
  `FeedbackText` text NOT NULL,
  `CreatedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `feedback`
--

INSERT INTO `feedback` (`FeedbackID`, `ProjectCode`, `AuthorRegNumber`, `FeedbackText`, `CreatedAt`) VALUES
(1, 'FYP-2025-003', 'SUP001', 'Good progress. Add validation to prevent assigning the same room to two students for overlapping periods.', '2026-12-02 16:38:38'),
(2, 'FYP-2025-004', 'SUP003', 'The incident workflow is clear. Include severity levels and a way to record the resolution date.', '2026-12-02 16:38:38'),
(3, 'FYP-2025-001', 'SUP001', 'The final report should explain the testing approach and include screenshots of the main workflows.', '2026-12-02 16:38:38');

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `MessageID` int(11) NOT NULL,
  `ProjectCode` varchar(30) NOT NULL,
  `SenderRegNumber` varchar(30) NOT NULL,
  `ReceiverRegNumber` varchar(30) NOT NULL,
  `MessageText` text NOT NULL,
  `SentAt` datetime DEFAULT NULL,
  `IsRead` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `messages`
--

INSERT INTO `messages` (`MessageID`, `ProjectCode`, `SenderRegNumber`, `ReceiverRegNumber`, `MessageText`, `SentAt`, `IsRead`) VALUES
(1, 'FYP-2025-003', 'RP23IT002', 'SUP001', 'Hello, I have completed the database design. Could you review the room allocation relationships?', '2026-12-04 16:38:38', 0),
(2, 'FYP-2025-003', 'SUP001', 'RP23IT002', 'Yes. Please also add a constraint or validation to prevent duplicate room allocation.', '2026-12-04 16:38:38', 0),
(3, 'FYP-2025-004', 'RP23NET004', 'SUP003', 'I have uploaded the first dashboard prototype for your review.', '2026-12-04 16:38:38', 0);

-- --------------------------------------------------------

--
-- Table structure for table `options`
--

CREATE TABLE `options` (
  `OptionCode` varchar(20) NOT NULL,
  `OptionName` varchar(120) NOT NULL,
  `DepartmentCode` varchar(20) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `options`
--

INSERT INTO `options` (`OptionCode`, `OptionName`, `DepartmentCode`, `createdAt`, `updatedAt`) VALUES
('ACC', 'Accounting', 'BUS', '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('CS', 'Computer Science', 'ICT', '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('ELC', 'Electrical Engineering', 'ENG', '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('IT', 'Information Technology', 'ICT', '2026-12-09 16:38:33', '2026-12-09 16:38:33'),
('NET', 'Networking', 'ICT', '2026-12-09 16:38:38', '2026-12-09 16:38:38');

-- --------------------------------------------------------

--
-- Table structure for table `progressupdates`
--

CREATE TABLE `progressupdates` (
  `ProgressID` int(11) NOT NULL,
  `ProjectCode` varchar(30) NOT NULL,
  `StudentRegNumber` varchar(30) NOT NULL,
  `Title` varchar(180) NOT NULL,
  `Description` text NOT NULL,
  `AttachmentPath` varchar(255) DEFAULT NULL,
  `SubmittedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `progressupdates`
--

INSERT INTO `progressupdates` (`ProgressID`, `ProjectCode`, `StudentRegNumber`, `Title`, `Description`, `AttachmentPath`, `SubmittedAt`) VALUES
(1, 'FYP-2025-003', 'RP23IT002', 'Requirements analysis completed', 'Interviewed hostel staff and documented room allocation, student application and reporting requirements.', NULL, '2026-11-27 16:38:38'),
(2, 'FYP-2025-003', 'RP23IT002', 'Database design completed', 'Prepared the initial database tables for students, rooms, applications and allocations.', NULL, '2026-11-27 16:38:38'),
(3, 'FYP-2025-004', 'RP23NET004', 'Prototype dashboard', 'Created the first dashboard screens and a draft incident reporting workflow.', NULL, '2026-11-27 16:38:38'),
(4, 'FYP-2025-001', 'RP23IT001', 'Final testing completed', 'Tested attendance recording, report generation and role-based access before final submission.', NULL, '2026-11-27 16:38:38');

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

CREATE TABLE `projects` (
  `ProjectCode` varchar(30) NOT NULL,
  `ProjectName` varchar(220) NOT NULL,
  `ProjectProblems` longtext NOT NULL,
  `ProjectSolutions` longtext NOT NULL,
  `ProjectAbstract` longtext NOT NULL,
  `ProjectDissertation` varchar(255) DEFAULT NULL,
  `ProjectSourceCodes` varchar(255) DEFAULT NULL,
  `StudentRegNumber` varchar(30) NOT NULL,
  `OptionCode` varchar(20) DEFAULT NULL,
  `ProjectStatus` enum('Pending','Changes Requested','Approved','Rejected','In Progress','Completed') NOT NULL DEFAULT 'Pending',
  `IsPublished` tinyint(1) NOT NULL DEFAULT 0,
  `CoordinatorRegNumber` varchar(30) DEFAULT NULL,
  `CoordinatorComment` text DEFAULT NULL,
  `SubmittedAt` datetime NOT NULL,
  `ApprovedAt` datetime DEFAULT NULL,
  `CompletedAt` datetime DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `projects`
--

INSERT INTO `projects` (`ProjectCode`, `ProjectName`, `ProjectProblems`, `ProjectSolutions`, `ProjectAbstract`, `ProjectDissertation`, `ProjectSourceCodes`, `StudentRegNumber`, `OptionCode`, `ProjectStatus`, `IsPublished`, `CoordinatorRegNumber`, `CoordinatorComment`, `SubmittedAt`, `ApprovedAt`, `CompletedAt`, `createdAt`, `updatedAt`) VALUES
('FYP-2025-001', 'Online Student Attendance Management System', 'The college records student attendance manually using paper registers. This process is slow, records can be lost, and preparing attendance reports takes a long time.', 'Develop a web-based attendance platform where lecturers record attendance, students view their records, and administrators generate reports.', 'This project develops an online student attendance management platform for a college. It provides lecturer, student and administrator accounts, attendance recording, searchable records and downloadable reports.', NULL, NULL, 'RP23IT001', 'IT', 'Completed', 1, 'COORD001', NULL, '2026-04-13 16:38:38', '2026-05-03 16:38:38', '2026-11-24 16:38:38', '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('FYP-2025-002', 'Library Book Borrowing and Tracking System', 'The library uses notebooks to register borrowed books. Staff struggle to know which books are available, overdue loans are difficult to identify, and searching borrowing history takes time.', 'Create a digital library system to register books, manage borrowing and returns, calculate due dates, and notify librarians about overdue books.', 'A web application for managing library books and borrowing transactions. Librarians maintain book records, register borrowers, track returns and view overdue-loan reports.', NULL, NULL, 'RP23CS003', 'CS', 'Approved', 1, 'COORD002', NULL, '2026-05-13 16:38:38', '2026-06-02 16:38:38', NULL, '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('FYP-2025-003', 'College Hostel Allocation Management System', 'Hostel room allocation is handled using paper lists and spreadsheets. This can cause duplicate room assignments, slow communication and difficulty checking room availability.', 'Build a centralized system for managing hostel rooms, student applications, allocation decisions and occupancy reports.', 'The project proposes a hostel allocation application that stores room information, receives student applications, supports allocation by authorized staff and displays occupancy information.', NULL, NULL, 'RP23IT002', 'IT', 'In Progress', 0, 'COORD001', NULL, '2026-07-02 16:38:38', '2026-07-22 16:38:38', NULL, '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('FYP-2025-004', 'Network Monitoring and Fault Reporting Dashboard', 'Network technicians do not have one dashboard for recording network faults and tracking their resolution. Fault reports are sometimes delayed or incomplete.', 'Develop a dashboard for registering network devices, reporting connectivity incidents, assigning technicians and tracking fault resolution.', 'A network support dashboard that helps technicians record network devices and incidents, monitor fault status and prepare service reports for an institution.', NULL, NULL, 'RP23NET004', 'NET', 'Approved', 1, 'COORD001', NULL, '2026-08-01 16:38:38', '2026-08-21 16:38:38', NULL, '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('FYP-2026-001', 'Web-Based Student Attendance Tracking Platform', 'Student attendance is recorded manually in classroom registers. Manual recording consumes teaching time, makes it difficult to find absent students, and complicates the preparation of attendance summaries.', 'Create a web-based student attendance tracking platform that allows lecturers to record attendance, students to view attendance history and administrators to produce attendance reports.', 'This proposal presents a web-based platform for tracking student attendance in a college. The platform will support user accounts, class attendance recording, attendance history and report generation. The goal is to reduce paperwork and improve access to accurate attendance information.', NULL, NULL, 'RP23IT005', 'IT', 'Pending', 0, NULL, NULL, '2026-12-05 16:38:38', NULL, NULL, '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('FYP-2026-002', 'Digital Marketplace for Local Farmers', 'Small-scale farmers have difficulty finding customers beyond their local markets. Buyers also lack a reliable way to compare available agricultural products and contact farmers.', 'Build an online marketplace where farmers publish products and prices, buyers search listings and contact sellers, and administrators manage user reports.', 'The proposed marketplace connects local farmers with potential buyers through product listings, search, seller profiles and basic order enquiries. It aims to improve product visibility and communication between farmers and customers.', NULL, NULL, 'RP23CS006', 'CS', 'Pending', 0, NULL, NULL, '2026-12-07 16:38:38', NULL, NULL, '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('FYP-2026-003', 'Smart Electricity Usage Monitoring System', 'Households often receive electricity bills without having an easy way to monitor daily consumption or identify unusual increases in usage.', 'Develop a monitoring dashboard that records electricity readings, displays consumption trends and provides alerts when usage exceeds a configured threshold.', 'This project focuses on an electricity usage monitoring solution. It presents consumption information through charts and summaries and helps users understand changes in their electricity usage over time.', NULL, NULL, 'RP23ELC008', 'ELC', 'Changes Requested', 0, 'COORD002', 'Please clarify the hardware or data source and explain how readings will be collected.', '2026-12-01 16:38:38', NULL, NULL, '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('FYP-2026-004', 'Personal Expense Tracking Application', 'Students who record expenses on paper often lose track of their spending and cannot easily summarize expenses by category or month.', 'Create a mobile-friendly expense tracker where users record income and expenses, categorize transactions and view monthly summaries.', 'A personal finance tracking application that helps users record transactions, organize spending categories and review monthly financial summaries.', NULL, NULL, 'RP23ACC007', 'ACC', 'Rejected', 0, 'COORD002', 'The proposal needs a clearer scope and a stronger explanation of its unique contribution.', '2026-11-09 16:38:38', NULL, NULL, '2026-12-09 16:38:38', '2026-12-09 16:38:38'),
('FYP-MXGE030S-1745', 'WERTY', 'FCFCACACACASCACACC', 'CDSVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV', 'VDSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS', '1796894489813-217105197.pdf', NULL, '24RP05401', 'NET', 'In Progress', 0, 'COORD001', NULL, '2026-12-09 17:13:24', '2026-12-09 17:15:07', NULL, '2026-12-09 17:13:24', '2026-12-10 09:21:29');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `sid` varchar(36) NOT NULL,
  `expires` datetime DEFAULT NULL,
  `data` text DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`sid`, `expires`, `data`, `createdAt`, `updatedAt`) VALUES
('zZ_0JfSWBn0Uk68LNOiZCsJwzhLhQ-zo', '2026-12-11 19:44:37', '{\"cookie\":{\"originalMaxAge\":28800000,\"expires\":\"2026-12-11T19:44:35.414Z\",\"secure\":false,\"httpOnly\":true,\"path\":\"/\",\"sameSite\":\"lax\"},\"flash\":{}}', '2026-12-11 11:44:35', '2026-12-11 11:44:37');

-- --------------------------------------------------------

--
-- Table structure for table `similaritychecks`
--

CREATE TABLE `similaritychecks` (
  `SimilarityCheckID` int(11) NOT NULL,
  `NewProjectCode` varchar(30) NOT NULL,
  `ExistingProjectCode` varchar(30) NOT NULL,
  `NameSimilarity` float NOT NULL,
  `ProblemSimilarity` float NOT NULL,
  `SolutionSimilarity` float NOT NULL,
  `AbstractSimilarity` float NOT NULL,
  `OverallSimilarity` float NOT NULL,
  `CheckedBy` varchar(30) NOT NULL,
  `CheckedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `similaritychecks`
--

INSERT INTO `similaritychecks` (`SimilarityCheckID`, `NewProjectCode`, `ExistingProjectCode`, `NameSimilarity`, `ProblemSimilarity`, `SolutionSimilarity`, `AbstractSimilarity`, `OverallSimilarity`, `CheckedBy`, `CheckedAt`) VALUES
(45, 'FYP-MXGE030S-1745', 'FYP-2025-001', 0, 0, 0, 0, 0, 'COORD001', '2026-12-09 17:14:29'),
(46, 'FYP-MXGE030S-1745', 'FYP-2025-002', 0, 0, 0, 0, 0, 'COORD001', '2026-12-09 17:14:29'),
(47, 'FYP-MXGE030S-1745', 'FYP-2025-003', 0, 0, 0, 0, 0, 'COORD001', '2026-12-09 17:14:29'),
(48, 'FYP-MXGE030S-1745', 'FYP-2025-004', 0, 0, 0, 0, 0, 'COORD001', '2026-12-09 17:14:29'),
(70, 'FYP-2026-001', 'FYP-2025-001', 38.63, 29.33, 67.91, 42.31, 44.26, 'ADMIN001', '2026-12-10 09:13:10');

-- --------------------------------------------------------

--
-- Table structure for table `supervisorassignments`
--

CREATE TABLE `supervisorassignments` (
  `AssignmentID` int(11) NOT NULL,
  `ProjectCode` varchar(30) NOT NULL,
  `SupervisorRegNumber` varchar(30) NOT NULL,
  `AssignedBy` varchar(30) NOT NULL,
  `AssignedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `supervisorassignments`
--

INSERT INTO `supervisorassignments` (`AssignmentID`, `ProjectCode`, `SupervisorRegNumber`, `AssignedBy`, `AssignedAt`) VALUES
(1, 'FYP-2025-001', 'SUP001', 'COORD001', '2026-08-31 16:38:38'),
(2, 'FYP-2025-002', 'SUP002', 'COORD002', '2026-08-31 16:38:38'),
(3, 'FYP-2025-003', 'SUP001', 'COORD001', '2026-08-31 16:38:38'),
(4, 'FYP-2025-004', 'SUP003', 'COORD001', '2026-08-31 16:38:38'),
(5, 'FYP-MXGE030S-1745', 'SUP002', 'COORD001', '2026-12-09 17:15:26'),
(6, 'FYP-MXGE030S-1745', 'SUP002', 'COORD001', '2026-12-09 17:18:59');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `StudentRegNumber` varchar(30) NOT NULL,
  `FirstName` varchar(80) NOT NULL,
  `LastName` varchar(80) NOT NULL,
  `Gender` enum('Male','Female','Other') DEFAULT NULL,
  `Email` varchar(150) NOT NULL,
  `PhoneNumber` varchar(30) DEFAULT NULL,
  `PasswordHash` varchar(255) NOT NULL,
  `Role` enum('student','coordinator','supervisor','admin') NOT NULL DEFAULT 'student',
  `OptionCode` varchar(20) DEFAULT NULL,
  `IsActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `DepartmentCode` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`StudentRegNumber`, `FirstName`, `LastName`, `Gender`, `Email`, `PhoneNumber`, `PasswordHash`, `Role`, `OptionCode`, `IsActive`, `createdAt`, `updatedAt`, `DepartmentCode`) VALUES
('24RP05401', 'Numugisha', 'Marc', 'Male', 'marcpatrick04@gmail.com', '0790177420', '$2b$12$UwQVNkdi6KM6JaA/gBv91.8CD44.iywJDOHUAwt8BmfSmzK3KV9wW', 'student', 'IT', 1, '2026-12-09 17:12:13', '2026-12-09 17:12:13', NULL),
('ADMIN001', 'System Administrator', 'Admin', NULL, 'admin@rpmusanze.ac.rw', NULL, '$2b$12$olGOYfJdjCqZH6Qxb/ieieG7l4.Rbd2LbabHdFRAYgpdttsMIareS', 'admin', NULL, 1, '2026-12-09 16:38:33', '2026-12-09 16:38:33', NULL),
('COORD001', 'Alice', 'Mukamana', 'Female', 'alice.coordinator@example.com', '0788000002', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'coordinator', 'IT', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL),
('COORD002', 'Eric', 'Niyonzima', 'Male', 'eric.coordinator@example.com', '0788000003', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'coordinator', 'CS', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL),
('RP23ACC007', 'Emmanuel', 'Twagirayezu', 'Male', 'emmanuel.student@example.com', '0788111007', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'student', 'ACC', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL),
('RP23CS003', 'Kevin', 'Nkurunziza', 'Male', 'kevin.student@example.com', '0788111003', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'student', 'CS', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL),
('RP23CS006', 'Olive', 'Umutoni', 'Female', 'olive.student@example.com', '0788111006', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'student', 'CS', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL),
('RP23ELC008', 'Beata', 'Iradukunda', 'Female', 'beata.student@example.com', '0788111008', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'student', 'ELC', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL),
('RP23IT001', 'David', 'Mugisha', 'Male', 'david.student@example.com', '0788111001', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'student', 'IT', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL),
('RP23IT002', 'Sarah', 'Uwase', 'Female', 'sarah.student@example.com', '0788111002', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'student', 'IT', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL),
('RP23IT005', 'Samuel', 'Nsengimana', 'Male', 'samuel.student@example.com', '0788111005', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'student', 'IT', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL),
('RP23NET004', 'Diane', 'Nyirahabimana', 'Female', 'diane.student@example.com', '0788111004', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'student', 'NET', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL),
('SUP001', 'Jean', 'Uwimana', 'Male', 'jean.supervisor@example.com', '0788000004', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'supervisor', 'IT', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL),
('SUP002', 'Grace', 'Ingabire', 'Female', 'grace.supervisor@example.com', '0788000005', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'supervisor', 'CS', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL),
('SUP003', 'Patrick', 'Habimana', 'Male', 'patrick.supervisor@example.com', '0788000006', '$2b$12$gCjRnOkyao9bBzOtONyuLehXqx4IT7hZb94gR3fpMlMSo/kfk7cbm', 'supervisor', 'NET', 1, '2026-12-09 16:38:38', '2026-12-09 16:38:38', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `departments`
--
ALTER TABLE `departments`
  ADD PRIMARY KEY (`DepartmentCode`),
  ADD UNIQUE KEY `DepartmentName` (`DepartmentName`),
  ADD UNIQUE KEY `DepartmentName_2` (`DepartmentName`);

--
-- Indexes for table `feedback`
--
ALTER TABLE `feedback`
  ADD PRIMARY KEY (`FeedbackID`),
  ADD KEY `ProjectCode` (`ProjectCode`),
  ADD KEY `AuthorRegNumber` (`AuthorRegNumber`);

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`MessageID`),
  ADD KEY `ProjectCode` (`ProjectCode`),
  ADD KEY `SenderRegNumber` (`SenderRegNumber`),
  ADD KEY `ReceiverRegNumber` (`ReceiverRegNumber`);

--
-- Indexes for table `options`
--
ALTER TABLE `options`
  ADD PRIMARY KEY (`OptionCode`),
  ADD KEY `DepartmentCode` (`DepartmentCode`);

--
-- Indexes for table `progressupdates`
--
ALTER TABLE `progressupdates`
  ADD PRIMARY KEY (`ProgressID`),
  ADD KEY `ProjectCode` (`ProjectCode`),
  ADD KEY `StudentRegNumber` (`StudentRegNumber`);

--
-- Indexes for table `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`ProjectCode`),
  ADD KEY `StudentRegNumber` (`StudentRegNumber`),
  ADD KEY `OptionCode` (`OptionCode`),
  ADD KEY `CoordinatorRegNumber` (`CoordinatorRegNumber`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`sid`);

--
-- Indexes for table `similaritychecks`
--
ALTER TABLE `similaritychecks`
  ADD PRIMARY KEY (`SimilarityCheckID`),
  ADD KEY `NewProjectCode` (`NewProjectCode`),
  ADD KEY `ExistingProjectCode` (`ExistingProjectCode`);

--
-- Indexes for table `supervisorassignments`
--
ALTER TABLE `supervisorassignments`
  ADD PRIMARY KEY (`AssignmentID`),
  ADD KEY `ProjectCode` (`ProjectCode`),
  ADD KEY `SupervisorRegNumber` (`SupervisorRegNumber`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`StudentRegNumber`),
  ADD UNIQUE KEY `Email` (`Email`),
  ADD UNIQUE KEY `Email_2` (`Email`),
  ADD UNIQUE KEY `PhoneNumber` (`PhoneNumber`),
  ADD UNIQUE KEY `PhoneNumber_2` (`PhoneNumber`),
  ADD KEY `Users_DepartmentCode_foreign_idx` (`DepartmentCode`),
  ADD KEY `OptionCode` (`OptionCode`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `feedback`
--
ALTER TABLE `feedback`
  MODIFY `FeedbackID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `messages`
--
ALTER TABLE `messages`
  MODIFY `MessageID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `progressupdates`
--
ALTER TABLE `progressupdates`
  MODIFY `ProgressID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `similaritychecks`
--
ALTER TABLE `similaritychecks`
  MODIFY `SimilarityCheckID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=71;

--
-- AUTO_INCREMENT for table `supervisorassignments`
--
ALTER TABLE `supervisorassignments`
  MODIFY `AssignmentID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `feedback`
--
ALTER TABLE `feedback`
  ADD CONSTRAINT `feedback_ibfk_1` FOREIGN KEY (`ProjectCode`) REFERENCES `projects` (`ProjectCode`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `feedback_ibfk_2` FOREIGN KEY (`AuthorRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `feedback_ibfk_3` FOREIGN KEY (`ProjectCode`) REFERENCES `projects` (`ProjectCode`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `feedback_ibfk_4` FOREIGN KEY (`AuthorRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `messages`
--
ALTER TABLE `messages`
  ADD CONSTRAINT `messages_ibfk_1` FOREIGN KEY (`ProjectCode`) REFERENCES `projects` (`ProjectCode`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `messages_ibfk_2` FOREIGN KEY (`SenderRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `messages_ibfk_3` FOREIGN KEY (`ReceiverRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `messages_ibfk_4` FOREIGN KEY (`ProjectCode`) REFERENCES `projects` (`ProjectCode`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `messages_ibfk_5` FOREIGN KEY (`SenderRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `messages_ibfk_6` FOREIGN KEY (`ReceiverRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `options`
--
ALTER TABLE `options`
  ADD CONSTRAINT `options_ibfk_1` FOREIGN KEY (`DepartmentCode`) REFERENCES `departments` (`DepartmentCode`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `options_ibfk_2` FOREIGN KEY (`DepartmentCode`) REFERENCES `departments` (`DepartmentCode`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `progressupdates`
--
ALTER TABLE `progressupdates`
  ADD CONSTRAINT `progressupdates_ibfk_1` FOREIGN KEY (`ProjectCode`) REFERENCES `projects` (`ProjectCode`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `progressupdates_ibfk_2` FOREIGN KEY (`StudentRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `progressupdates_ibfk_3` FOREIGN KEY (`ProjectCode`) REFERENCES `projects` (`ProjectCode`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `progressupdates_ibfk_4` FOREIGN KEY (`StudentRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `projects`
--
ALTER TABLE `projects`
  ADD CONSTRAINT `projects_ibfk_1` FOREIGN KEY (`StudentRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `projects_ibfk_2` FOREIGN KEY (`OptionCode`) REFERENCES `options` (`OptionCode`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `projects_ibfk_3` FOREIGN KEY (`CoordinatorRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `projects_ibfk_4` FOREIGN KEY (`StudentRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `projects_ibfk_5` FOREIGN KEY (`OptionCode`) REFERENCES `options` (`OptionCode`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `projects_ibfk_6` FOREIGN KEY (`CoordinatorRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `similaritychecks`
--
ALTER TABLE `similaritychecks`
  ADD CONSTRAINT `similaritychecks_ibfk_1` FOREIGN KEY (`NewProjectCode`) REFERENCES `projects` (`ProjectCode`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `similaritychecks_ibfk_2` FOREIGN KEY (`ExistingProjectCode`) REFERENCES `projects` (`ProjectCode`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `similaritychecks_ibfk_3` FOREIGN KEY (`NewProjectCode`) REFERENCES `projects` (`ProjectCode`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `similaritychecks_ibfk_4` FOREIGN KEY (`ExistingProjectCode`) REFERENCES `projects` (`ProjectCode`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `supervisorassignments`
--
ALTER TABLE `supervisorassignments`
  ADD CONSTRAINT `supervisorassignments_ibfk_1` FOREIGN KEY (`ProjectCode`) REFERENCES `projects` (`ProjectCode`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `supervisorassignments_ibfk_2` FOREIGN KEY (`SupervisorRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `supervisorassignments_ibfk_3` FOREIGN KEY (`ProjectCode`) REFERENCES `projects` (`ProjectCode`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `supervisorassignments_ibfk_4` FOREIGN KEY (`SupervisorRegNumber`) REFERENCES `users` (`StudentRegNumber`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `Users_DepartmentCode_foreign_idx` FOREIGN KEY (`DepartmentCode`) REFERENCES `departments` (`DepartmentCode`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`OptionCode`) REFERENCES `options` (`OptionCode`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `users_ibfk_2` FOREIGN KEY (`OptionCode`) REFERENCES `options` (`OptionCode`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
