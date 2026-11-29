import os
from xml.sax.saxutils import escape
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    HRFlowable,
    KeepTogether,
)

OUTPUT_PATH = os.path.join(
    os.path.dirname(os.path.dirname(__file__)),
    "public",
    "assets",
    "resume",
    "Sangeet-Full-Stack-Developer-Resume.pdf",
)

PURPLE = colors.HexColor("#6D28D9")
DARK_TEXT = colors.HexColor("#18181B")
MUTED_TEXT = colors.HexColor("#52525B")
RULE_COLOR = colors.HexColor("#DDD6FE")
LINK_HEX = "#5B21B6"


def link(url, label):
    return f'<a href="{escape(url)}" color="{LINK_HEX}"><u>{escape(label)}</u></a>'


def build_resume():
    os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
    doc = SimpleDocTemplate(
        OUTPUT_PATH,
        pagesize=A4,
        leftMargin=0.48 * inch,
        rightMargin=0.48 * inch,
        topMargin=0.36 * inch,
        bottomMargin=0.36 * inch,
        title="Sangeet - Full Stack Developer Resume",
        author="Sangeet",
        subject="Full Stack Developer (MERN Stack) Resume",
    )

    styles = {
        "name": ParagraphStyle(
            "Name",
            fontName="Helvetica-Bold",
            fontSize=22,
            leading=24,
            textColor=DARK_TEXT,
            spaceAfter=1,
        ),
        "role": ParagraphStyle(
            "Role",
            fontName="Helvetica-Bold",
            fontSize=10.5,
            leading=13,
            textColor=PURPLE,
            spaceAfter=2,
        ),
        "contact": ParagraphStyle(
            "Contact",
            fontName="Helvetica",
            fontSize=9.3,
            leading=12,
            textColor=MUTED_TEXT,
            spaceAfter=5,
        ),
        "section": ParagraphStyle(
            "Section",
            fontName="Helvetica-Bold",
            fontSize=11,
            leading=12.5,
            textColor=PURPLE,
            spaceBefore=4,
            spaceAfter=1.5,
        ),
        "body": ParagraphStyle(
            "Body",
            fontName="Helvetica",
            fontSize=9.5,
            leading=11.8,
            textColor=DARK_TEXT,
            spaceAfter=2,
        ),
        "skill": ParagraphStyle(
            "Skill",
            fontName="Helvetica",
            fontSize=9.5,
            leading=11.6,
            textColor=DARK_TEXT,
            spaceAfter=1.2,
        ),
        "itemHeader": ParagraphStyle(
            "ItemHeader",
            fontName="Helvetica-Bold",
            fontSize=9.7,
            leading=12,
            textColor=DARK_TEXT,
            spaceBefore=2.5,
            spaceAfter=0.8,
        ),
        "itemMeta": ParagraphStyle(
            "ItemMeta",
            fontName="Helvetica-Oblique",
            fontSize=9.0,
            leading=11.2,
            textColor=MUTED_TEXT,
            spaceAfter=1.2,
        ),
        "bullet": ParagraphStyle(
            "Bullet",
            fontName="Helvetica",
            fontSize=9.5,
            leading=11.6,
            leftIndent=11,
            firstLineIndent=-7,
            textColor=DARK_TEXT,
            spaceAfter=1.0,
        ),
    }

    story = []

    def section_header_items(title):
        return [
            Paragraph(escape(title), styles["section"]),
            HRFlowable(
                width="100%",
                thickness=0.7,
                color=RULE_COLOR,
                spaceBefore=0,
                spaceAfter=3.5,
            ),
        ]

    # Header
    story.append(Paragraph("SANGEET", styles["name"]))
    story.append(
        Paragraph(
            "Full Stack Developer | MERN Stack  &bull;  Frontend Developer",
            styles["role"],
        )
    )
    contact_line = (
        f"New Delhi, India  |  "
        f"{link('tel:+919312621237', '+91 9312621237')}  |  "
        f"{link('mailto:kumarsangeet724@gmail.com', 'kumarsangeet724@gmail.com')}  |  "
        f"{link('https://www.linkedin.com/in/sangeet-a62094255/', 'LinkedIn')}  |  "
        f"{link('https://github.com/Sangeet-30', 'GitHub: Sangeet-30')}"
    )
    story.append(Paragraph(contact_line, styles["contact"]))

    # Professional Summary
    story.append(
        KeepTogether(
            section_header_items("PROFESSIONAL SUMMARY")
            + [
                Paragraph(
                    "Full Stack Developer specializing in the MERN stack, with hands-on experience building "
                    "and deploying modern web applications using React, Node.js, Express.js, and MongoDB. "
                    "Experienced in developing responsive user interfaces, REST APIs, authentication systems, "
                    "database integrations, and real-time application features. Built full-stack projects "
                    "including fitness tracking and team collaboration platforms. Strong foundation in "
                    "JavaScript, Redux, Python, and Data Structures &amp; Algorithms, focused on developing "
                    "maintainable and practical software solutions.",
                    styles["body"],
                )
            ]
        )
    )

    # Technical Skills
    skills_lines = [
        ("Programming", "JavaScript ES6+, Python, HTML5, CSS3"),
        ("Frontend", "React 19, Redux, Redux Toolkit, React Router, Tailwind CSS 4, Vite"),
        ("Backend", "Node.js, Express.js 5, REST APIs, Socket.IO"),
        ("Database", "MongoDB, Mongoose, MySQL"),
        ("Authentication & Security", "JWT Authentication, HttpOnly Cookies, Protected Routes, Role-Based Access Control (RBAC)"),
        ("Cloud & Deployment", "Cloudinary, MongoDB Atlas, Vercel, GitHub Pages, Netlify, Render"),
        ("Tools & Core", "Git, GitHub, VS Code, Data Structures and Algorithms, Responsive Web Design, API Integration"),
    ]
    story.append(
        KeepTogether(
            section_header_items("TECHNICAL SKILLS")
            + [
                Paragraph(f"<b>{escape(label)}:</b> {escape(val)}", styles["skill"])
                for label, val in skills_lines
            ]
        )
    )

    # Projects
    crewweave_block = [
        Paragraph(
            f"<b>CrewWeave</b> — Full-Stack Team Collaboration &amp; Task Management Platform  |  "
            f"{link('https://crewweave.vercel.app/', 'Live Demo')}  |  "
            f"{link('https://github.com/Sangeet-30/CrewWeave', 'GitHub')}",
            styles["itemHeader"],
        ),
        Paragraph(
            "Stack: React, Vite, Node.js, Express.js, MongoDB, Socket.IO, Cloudinary",
            styles["itemMeta"],
        ),
        Paragraph(
            "• Implemented multi-workspace, team, project, and task management within a unified collaboration platform.",
            styles["bullet"],
        ),
        Paragraph(
            "• Built interactive Kanban boards and list views alongside task dependencies and workspace analytics.",
            styles["bullet"],
        ),
        Paragraph(
            "• Integrated real-time collaboration using Socket.IO for live updates, comments, notifications, and activity logs.",
            styles["bullet"],
        ),
        Paragraph(
            "• Implemented JWT authentication, protected routes, and Role-Based Access Control (RBAC) across workspaces.",
            styles["bullet"],
        ),
        Paragraph(
            "• Integrated Cloudinary for cloud media and file uploads.",
            styles["bullet"],
        ),
    ]
    story.append(
        KeepTogether(section_header_items("FULL-STACK & BACKEND PROJECTS") + crewweave_block)
    )

    fittrack_block = [
        Paragraph(
            f"<b>FitTrack Pro</b> — Full-Stack Fitness Tracking Platform  |  "
            f"{link('https://fit-track-performance-lab.vercel.app/', 'Live Demo')}  |  "
            f"{link('https://github.com/Sangeet-30/FitTrack-performance-lab', 'GitHub')}",
            styles["itemHeader"],
        ),
        Paragraph(
            "Stack: React 19, Vite, Tailwind CSS 4, Node.js, Express.js 5, MongoDB Atlas, Mongoose",
            styles["itemMeta"],
        ),
        Paragraph(
            "• Developed a responsive full-stack fitness tracking application with integrated dashboard analytics and progress tracking.",
            styles["bullet"],
        ),
        Paragraph(
            "• Implemented workout programs, training logs, fitness goals, and milestone tracking workflows.",
            styles["bullet"],
        ),
        Paragraph(
            "• Built daily nutrition, calorie, macronutrient, and hydration tracking modules with light and dark theme support.",
            styles["bullet"],
        ),
        Paragraph(
            "• Implemented JWT authentication using HttpOnly cookies, protected routes, and an interactive demo mode.",
            styles["bullet"],
        ),
        Paragraph(
            "• Integrated React frontend views with Express.js 5 REST APIs and MongoDB Atlas persistence via Mongoose.",
            styles["bullet"],
        ),
    ]
    story.append(KeepTogether(fittrack_block))

    todoflow_block = [
        Paragraph(
            f"<b>TodoFlow</b> — Full-Stack Task Management Application  |  "
            f"{link('https://full-stack-todo-app-sigma-hazel.vercel.app/', 'Live Demo')}  |  "
            f"{link('https://github.com/Sangeet-30/Full-Stack-Todo-App', 'GitHub')}",
            styles["itemHeader"],
        ),
        Paragraph(
            "• Built a full-stack task management application with React, Node.js, Express.js, and MongoDB for organizing and managing daily tasks.",
            styles["bullet"],
        ),
    ]
    story.append(KeepTogether(todoflow_block))

    airbnb_block = [
        Paragraph(
            f"<b>Airbnb Backend V5</b> — Backend Authentication &amp; File Handling Project  |  "
            f"{link('https://airbnb-backend-v5.onrender.com/', 'Live Demo')}  |  "
            f"{link('https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-5_Auth-Upload-Download', 'GitHub')}",
            styles["itemHeader"],
        ),
        Paragraph(
            "• Developed a Node.js and Express.js backend application featuring user authentication, protected routes, and file upload and download functionality.",
            styles["bullet"],
        ),
    ]
    story.append(KeepTogether(airbnb_block))

    # Work Experience
    exp_block = [
        Paragraph(
            "<b>Quality Engineer</b> — Balaji Aluminium Extrusions (P) Ltd.  |  February 2024 – October 2025 (1 year 9 months)",
            styles["itemHeader"],
        ),
        Paragraph(
            "• Worked in quality inspection and assurance, GD&amp;T dimensional inspection, testing equipment (VMM, UTM, Spectro), 5S documentation, and production quality processes.",
            styles["bullet"],
        ),
    ]
    story.append(KeepTogether(section_header_items("WORK EXPERIENCE") + exp_block))

    # Education
    edu_block = [
        Paragraph(
            "<b>Bachelor of Technology (B.Tech) — Mechanical Engineering</b>  |  July 2021 – December 2024  |  First Division",
            styles["itemHeader"],
        ),
        Paragraph(
            "Ganga Institute of Technology &amp; Management (GITAM) — Maharishi Dayanand University (MDU), Rohtak",
            styles["body"],
        ),
        Paragraph(
            "<b>Diploma in Mechanical Engineering</b>  |  August 2017 – October 2020 — School of Diploma Engineering (Ganga Technical Campus)",
            styles["skill"],
        ),
    ]
    story.append(KeepTogether(section_header_items("EDUCATION") + edu_block))

    # Certifications & Honors
    certs = [
        ("NodeJs + ExpressJs + MongoDB", "93%", "October 14, 2026", "https://knowledgegate.in/certificate/CFF2999A"),
        ("React and Redux", "98%", "September 8, 2026", "https://knowledgegate.in/certificate/27F09C79"),
        ("Complete JAVASCRIPT", "100%", "August 5, 2026", "https://knowledgegate.in/certificate/4B1D0450"),
        ("Complete CSS", "100%", "July 22, 2026", "https://knowledgegate.in/certificate/CFA45A1D"),
        ("Complete HTML", "100%", "July 22, 2026", "https://knowledgegate.in/certificate/59F58C58"),
    ]
    cert_items = [
        Paragraph(
            f"• <b>{escape(title)}</b> — Score: {escape(score)}  |  Issued: {escape(date)}  |  "
            f"{link(url, 'Verify Certificate')}",
            styles["bullet"],
        )
        for title, score, date, url in certs
    ]
    cert_items.append(
        Paragraph(
            "• <b>Honor / Award:</b> 1st Prize — Tech-Manthan Project Competition",
            styles["bullet"],
        )
    )
    story.append(KeepTogether(section_header_items("CERTIFICATIONS (KNOWLEDGEGATE) & HONORS") + cert_items))

    doc.build(story)
    print(f"Generated PDF at {OUTPUT_PATH}")


if __name__ == "__main__":
    build_resume()
