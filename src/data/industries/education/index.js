import {
  FaChalkboardTeacher,
  FaGraduationCap,
  FaBookOpen,
  FaUserGraduate,
  FaLock,
  FaRobot,
  FaClock,
  FaLaptopCode,
} from "react-icons/fa";
import { SiGoogleclassroom } from "react-icons/si";
import { MdOutlineLibraryBooks } from "react-icons/md";
import { education } from "../../../../public";

export const educationContent = {
  hero: {
    badge: "EDUCATION SOLUTIONS",
    title: "Revolutionizing Learning with Smart Educational Technology",
    subtitle:
      "We build custom digital education platforms that enhance student engagement, streamline administration, and empower educators with data-driven insights.",
    primaryButtonText: "Explore Education Solutions",
    secondaryButtonText: "Schedule a Demo",
    image: education,
    stats: [
      { value: "92%", label: "Improved Learning Outcomes" },
      { value: "60%", label: "Reduced Manual Workload" },
      { value: "85%", label: "Student Engagement" },
    ],
  },
  solutions: {
    title: "Education Solutions",
    subtitle:
      "End-to-end technology solutions for schools, universities, ed-tech startups, and corporate training programs.",
    items: [
      {
        icon: <FaChalkboardTeacher />,
        title: "Learning Management Systems",
        description:
          "Robust LMS platforms for content delivery, assessments, progress tracking, and collaboration.",
      },
      {
        icon: <FaUserGraduate />,
        title: "Student Information Systems",
        description:
          "Comprehensive platforms to manage student data, enrollment, grades, and communication.",
      },
      {
        icon: <FaRobot />,
        title: "AI Tutoring Assistants",
        description:
          "AI-driven tools that provide personalized learning paths and 24/7 academic assistance.",
      },
      {
        icon: <SiGoogleclassroom />,
        title: "Virtual Classrooms",
        description:
          "Secure, scalable platforms for live and recorded lectures, interactive whiteboards, and collaboration.",
      },
      {
        icon: <FaLock />,
        title: "Data Privacy & Security",
        description:
          "Compliance-ready systems ensuring safe handling of student records and educational data.",
      },
      {
        icon: <MdOutlineLibraryBooks />,
        title: "Digital Libraries",
        description:
          "Centralized access to textbooks, research papers, and multimedia content for enhanced learning.",
      },
    ],
  },
  benefits: {
    title: "Benefits for Educational Institutions",
    subtitle:
      "Empower your educators, engage students, and drive institutional efficiency through digital transformation.",
    items: [
      {
        icon: <FaGraduationCap />,
        title: "Enhanced Student Outcomes",
        description:
          "Use real-time analytics and feedback systems to improve academic performance and retention.",
      },
      {
        icon: <FaClock />,
        title: "Time-Saving Automation",
        description:
          "Automate grading, attendance, and administrative tasks to save time and improve accuracy.",
      },
      {
        icon: <FaLaptopCode />,
        title: "Scalable E-Learning Infrastructure",
        description:
          "Seamlessly scale your education platform for hybrid, remote, or global learning needs.",
      },
      {
        icon: <FaBookOpen />,
        title: "Personalized Learning",
        description:
          "Create tailored learning experiences based on student needs, pace, and performance data.",
      },
    ],
  },
};
