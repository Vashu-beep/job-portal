// backend/seed.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');
const Job = require('./models/Job');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding...');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

const seedUsers = async () => {
  const users = [
    {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'jobseeker',
      phone: '+1234567890',
      address: '123 Main St, New York',
      skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
      experience: '5 years as Full Stack Developer',
      education: 'B.Tech in Computer Science',
    },
    {
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'password123',
      role: 'employer',
      phone: '+1987654321',
      address: '456 Park Ave, San Francisco',
      company: 'TechCorp Inc.',
    },
    {
      name: 'Mike Johnson',
      email: 'mike@example.com',
      password: 'password123',
      role: 'jobseeker',
      phone: '+1122334455',
      address: '789 Broadway, Chicago',
      skills: ['Python', 'Django', 'AWS', 'Docker'],
      experience: '3 years as Backend Developer',
      education: 'M.S. in Software Engineering',
    },
    {
      name: 'Sarah Williams',
      email: 'sarah@example.com',
      password: 'password123',
      role: 'employer',
      phone: '+1555666777',
      address: '101 Tech Blvd, Austin',
      company: 'StartupX',
    },
  ];

  console.log('Seeding users...');
  
  for (let userData of users) {
    const userExists = await User.findOne({ email: userData.email });
    
    if (!userExists) {
      const salt = await bcrypt.genSalt(10);
      userData.password = await bcrypt.hash(userData.password, salt);
      
      await User.create(userData);
      console.log(`User created: ${userData.email}`);
    } else {
      console.log(`User already exists: ${userData.email}`);
    }
  }
};

const seedJobs = async () => {
  const employers = await User.find({ role: 'employer' });
  
  const jobs = [
    {
      title: 'Senior React Developer',
      description: 'We are looking for an experienced React developer to join our frontend team. You will be responsible for building user interfaces, collaborating with designers, and mentoring junior developers.',
      requirements: [
        '5+ years of experience with React',
        'Strong JavaScript/TypeScript skills',
        'Experience with state management (Redux/MobX)',
        'Knowledge of modern CSS frameworks',
        'Understanding of RESTful APIs',
      ],
      responsibilities: [
        'Develop new user-facing features',
        'Build reusable components and libraries',
        'Optimize applications for maximum performance',
        'Collaborate with back-end developers',
        'Write unit and integration tests',
      ],
      skills: ['React', 'JavaScript', 'TypeScript', 'Redux', 'CSS', 'HTML'],
      location: 'San Francisco, CA',
      type: 'Full-time',
      category: 'IT',
      salary: {
        min: 120000,
        max: 180000,
        currency: 'USD'
      },
      experienceLevel: 'Senior',
      company: 'TechCorp Inc.',
      companyLogo: 'https://example.com/techcorp-logo.png',
      applicationDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      isActive: true,
    },
    {
      title: 'Frontend Engineer',
      description: 'Join our design-focused frontend team to create beautiful, responsive web applications. We value clean code and great user experiences.',
      requirements: [
        '3+ years of frontend development',
        'Proficiency in React and modern JavaScript',
        'Experience with CSS/SASS/LESS',
        'Understanding of responsive design',
        'Portfolio of previous work',
      ],
      responsibilities: [
        'Implement responsive web designs',
        'Work closely with UX/UI designers',
        'Improve frontend performance',
        'Participate in code reviews',
        'Stay updated with frontend technologies',
      ],
      skills: ['React', 'JavaScript', 'CSS', 'UI/UX', 'Figma', 'Webpack'],
      location: 'Remote',
      type: 'Remote',
      category: 'Design',
      salary: {
        min: 90000,
        max: 130000,
        currency: 'USD'
      },
      experienceLevel: 'Mid',
      company: 'DesignHub',
      applicationDeadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
      isActive: true,
    },
    {
      title: 'Full Stack Developer',
      description: 'Work on exciting new products from concept to deployment. We\'re looking for someone who enjoys both frontend and backend development.',
      requirements: [
        '4+ years of full stack development',
        'Experience with Node.js and React',
        'Knowledge of MongoDB or similar databases',
        'Understanding of cloud platforms (AWS/Azure)',
        'Experience with Docker',
      ],
      responsibilities: [
        'Develop both frontend and backend features',
        'Design and implement APIs',
        'Deploy and maintain applications',
        'Write clean, maintainable code',
        'Collaborate with cross-functional teams',
      ],
      skills: ['Node.js', 'React', 'MongoDB', 'AWS', 'Docker', 'Express'],
      location: 'New York, NY',
      type: 'Full-time',
      category: 'IT',
      salary: {
        min: 110000,
        max: 150000,
        currency: 'USD'
      },
      experienceLevel: 'Mid',
      company: 'StartupX',
      applicationDeadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
      isActive: true,
    },
    {
      title: 'Backend Engineer',
      description: 'Join our backend team to build scalable and reliable APIs. You\'ll work on core infrastructure and data processing systems.',
      requirements: [
        '5+ years of backend development',
        'Strong experience with Node.js/Python',
        'Knowledge of database design and optimization',
        'Experience with microservices architecture',
        'Understanding of system design',
      ],
      responsibilities: [
        'Design and implement RESTful APIs',
        'Optimize database queries',
        'Implement caching strategies',
        'Ensure system reliability and scalability',
        'Monitor system performance',
      ],
      skills: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
      location: 'Austin, TX',
      type: 'Full-time',
      category: 'Engineering',
      salary: {
        min: 130000,
        max: 170000,
        currency: 'USD'
      },
      experienceLevel: 'Senior',
      company: 'TechCorp Inc.',
      applicationDeadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000), // 20 days from now
      isActive: true,
    },
    {
      title: 'DevOps Engineer',
      description: 'Help us build and maintain our CI/CD pipelines and cloud infrastructure. We value automation and reliability.',
      requirements: [
        '4+ years of DevOps experience',
        'Experience with AWS/GCP/Azure',
        'Knowledge of Kubernetes and Docker',
        'Experience with CI/CD tools',
        'Understanding of infrastructure as code',
      ],
      responsibilities: [
        'Manage cloud infrastructure',
        'Implement CI/CD pipelines',
        'Monitor system performance',
        'Ensure system security',
        'Automate deployment processes',
      ],
      skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'Linux'],
      location: 'Remote',
      type: 'Remote',
      category: 'IT',
      salary: {
        min: 120000,
        max: 160000,
        currency: 'USD'
      },
      experienceLevel: 'Mid',
      company: 'StartupX',
      applicationDeadline: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000), // 35 days from now
      isActive: true,
    },
    {
      title: 'Product Manager',
      description: 'Lead product development from conception to launch. Work closely with engineering, design, and marketing teams.',
      requirements: [
        '5+ years of product management',
        'Experience in tech industry',
        'Strong analytical skills',
        'Excellent communication skills',
        'Understanding of Agile methodologies',
      ],
      responsibilities: [
        'Define product vision and strategy',
        'Create product roadmaps',
        'Work with cross-functional teams',
        'Analyze market trends',
        'Gather and prioritize requirements',
      ],
      skills: ['Product Management', 'Agile', 'JIRA', 'Analytics', 'Strategy', 'Communication'],
      location: 'San Francisco, CA',
      type: 'Full-time',
      category: 'Marketing',
      salary: {
        min: 140000,
        max: 200000,
        currency: 'USD'
      },
      experienceLevel: 'Senior',
      company: 'DesignHub',
      applicationDeadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000), // 25 days from now
      isActive: true,
    },
    {
      title: 'Data Scientist',
      description: 'Join our data team to analyze large datasets and build predictive models. Help us make data-driven decisions.',
      requirements: [
        '4+ years of data science experience',
        'Strong Python/R skills',
        'Experience with machine learning',
        'Knowledge of SQL and databases',
        'Understanding of statistics',
      ],
      responsibilities: [
        'Analyze complex datasets',
        'Build predictive models',
        'Create data visualizations',
        'Collaborate with business teams',
        'Present findings to stakeholders',
      ],
      skills: ['Python', 'R', 'Machine Learning', 'SQL', 'Statistics', 'TensorFlow'],
      location: 'New York, NY',
      type: 'Full-time',
      category: 'Engineering',
      salary: {
        min: 130000,
        max: 180000,
        currency: 'USD'
      },
      experienceLevel: 'Mid',
      company: 'TechCorp Inc.',
      applicationDeadline: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000), // 40 days from now
      isActive: true,
    },
    {
      title: 'UX Designer',
      description: 'Create intuitive and beautiful user experiences for our products. Conduct user research and design interfaces.',
      requirements: [
        '3+ years of UX design',
        'Portfolio of design work',
        'Experience with design tools',
        'Understanding of user research',
        'Knowledge of design systems',
      ],
      responsibilities: [
        'Conduct user research',
        'Create wireframes and prototypes',
        'Design user interfaces',
        'Collaborate with developers',
        'Test and iterate designs',
      ],
      skills: ['Figma', 'Sketch', 'User Research', 'Prototyping', 'UI Design', 'Design Systems'],
      location: 'Remote',
      type: 'Remote',
      category: 'Design',
      salary: {
        min: 85000,
        max: 120000,
        currency: 'USD'
      },
      experienceLevel: 'Mid',
      company: 'DesignHub',
      applicationDeadline: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000), // 50 days from now
      isActive: true,
    },
    {
      title: 'Marketing Specialist',
      description: 'Develop and execute marketing campaigns to promote our products. Analyze campaign performance and optimize strategies.',
      requirements: [
        '3+ years of marketing experience',
        'Knowledge of digital marketing',
        'Experience with analytics tools',
        'Excellent writing skills',
        'Understanding of SEO/SEM',
      ],
      responsibilities: [
        'Create marketing campaigns',
        'Manage social media channels',
        'Analyze campaign performance',
        'Write marketing content',
        'Collaborate with sales team',
      ],
      skills: ['Digital Marketing', 'SEO', 'Social Media', 'Content Writing', 'Analytics', 'Google Ads'],
      location: 'Austin, TX',
      type: 'Full-time',
      category: 'Marketing',
      salary: {
        min: 70000,
        max: 95000,
        currency: 'USD'
      },
      experienceLevel: 'Entry',
      company: 'StartupX',
      applicationDeadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
      isActive: true,
    },
    {
      title: 'QA Engineer',
      description: 'Ensure the quality of our software products through rigorous testing. Develop test plans and automate testing processes.',
      requirements: [
        '4+ years of QA experience',
        'Experience with automated testing',
        'Knowledge of testing frameworks',
        'Understanding of SDLC',
        'Attention to detail',
      ],
      responsibilities: [
        'Develop test plans',
        'Write automated tests',
        'Perform manual testing',
        'Report and track bugs',
        'Collaborate with development team',
      ],
      skills: ['Selenium', 'Jest', 'Cypress', 'Manual Testing', 'Test Automation', 'Bug Tracking'],
      location: 'Remote',
      type: 'Remote',
      category: 'IT',
      salary: {
        min: 80000,
        max: 110000,
        currency: 'USD'
      },
      experienceLevel: 'Mid',
      company: 'TechCorp Inc.',
      applicationDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      isActive: true,
    },
  ];

  console.log('Seeding jobs...');
  
  for (let i = 0; i < jobs.length; i++) {
    const jobData = jobs[i];
    const employer = employers[i % employers.length];
    
    const jobExists = await Job.findOne({ 
      title: jobData.title,
      company: jobData.company 
    });
    
    if (!jobExists) {
      await Job.create({
        ...jobData,
        employer: employer._id,
        applications: [],
      });
      console.log(`Job created: ${jobData.title} at ${jobData.company}`);
    } else {
      console.log(`Job already exists: ${jobData.title} at ${jobData.company}`);
    }
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing data (optional)
    // await User.deleteMany({});
    // await Job.deleteMany({});
    
    await seedUsers();
    await seedJobs();
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();