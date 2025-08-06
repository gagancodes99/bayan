import React, { useState, useEffect, createContext, useContext } from 'react';
import { Calendar, Users, TrendingUp, Award, Trophy, Heart, Brain, Activity, Bell, ChevronRight, Star, Coffee, Sun, Moon, Droplet, Wind, Zap, Target, BookOpen, MessageCircle, FileText, BarChart, PieChart, Clock, AlertCircle, CheckCircle, XCircle, Info, Settings, LogOut, Search, Filter, Download, Upload, Edit, Trash2, Plus, Minus, ChevronDown, ChevronUp, Menu, X, Home, User, Shield, Database, CreditCard, Key, Monitor, Headphones, Building, Mail, Phone, MapPin, Globe, Briefcase, Gift, Sparkles, Flame, Video, UserCheck, DollarSign, Package, Server, Layers, Eye, Lock, Send, RefreshCw, ArrowRight, ArrowLeft, MoreVertical } from 'lucide-react';

// Context for global state
const AppContext = createContext();

// Enhanced Mock Data with more realistic information
const mockUsers = {
  employee: {
    id: 1,
    name: "Sarah Ahmad",
    avatar: "👩‍💼",
    email: "sarah.ahmad@company.com",
    points: 2450,
    streak: 12,
    level: "Gold",
    badges: ["Early Bird", "Hydration Hero", "Mindful Master"],
    language: 'en',
    role: 'employee',
    department: 'Marketing',
    joinDate: '2024-03-15',
    manager: 'Ahmed Hassan',
    wellness: {
      overall: 78,
      physical: 82,
      mental: 74,
      social: 76,
      sleep: 85
    },
    recentActivities: [
      { date: '2025-08-05', type: 'checkin', points: 50 },
      { date: '2025-08-04', type: 'meditation', points: 20 },
      { date: '2025-08-03', type: 'challenge', points: 100 }
    ]
  },
  admin: {
    id: 2,
    name: "Ahmed Hassan",
    avatar: "👨‍💼",
    email: "ahmed.hassan@company.com",
    language: 'en',
    role: 'admin',
    department: 'HR',
    teamSize: 248,
    activeCampaigns: 3,
    permissions: ['view_all', 'create_challenges', 'send_broadcasts', 'generate_reports']
  },
  therapist: {
    id: 3,
    name: "Dr. Layla Mansour",
    avatar: "👩‍⚕️",
    email: "layla.mansour@company.com",
    language: 'en',
    role: 'therapist',
    specialization: 'Clinical Psychology',
    licenseNumber: 'PSY-2024-567',
    rating: 4.9,
    totalSessions: 342,
    activeClients: 28,
    availability: 'Available',
    certifications: ['CBT', 'Mindfulness-Based Therapy', 'Stress Management']
  },
  superadmin: {
    id: 4,
    name: "Omar Al-Rashid",
    avatar: "👨‍💻",
    email: "omar.rashid@bayan.com",
    language: 'en',
    role: 'superadmin',
    title: 'Platform Administrator',
    company: 'BAYAN Wellness',
    systemHealth: 98,
    totalTenants: 15,
    activeUsers: 3847
  }
};

// Employee mock data
const mockEmployees = [
  { id: 1, name: "Sarah Ahmad", department: "Marketing", wellness: 78, lastCheckin: "2 hours ago", risk: "low", mood: 4, streak: 12 },
  { id: 2, name: "Omar Al-Zahra", department: "Sales", wellness: 65, lastCheckin: "1 day ago", risk: "medium", mood: 3, streak: 3 },
  { id: 3, name: "Fatima Said", department: "Engineering", wellness: 89, lastCheckin: "30 min ago", risk: "low", mood: 5, streak: 21 },
  { id: 4, name: "Ali Rahman", department: "Marketing", wellness: 52, lastCheckin: "3 days ago", risk: "high", mood: 2, streak: 0 },
  { id: 5, name: "Layla Hassan", department: "Sales", wellness: 71, lastCheckin: "5 hours ago", risk: "medium", mood: 3, streak: 7 }
];

// Therapist clients
const mockClients = [
  {
    id: 1,
    name: "Sarah Ahmad",
    department: "Marketing",
    nextSession: "2025-08-08 10:00 AM",
    totalSessions: 5,
    status: "Improving",
    riskLevel: "Medium",
    lastSession: "2025-08-01",
    notes: "Shows improvement in stress management",
    assignedPrograms: ["Stress Management", "Mindfulness"]
  },
  {
    id: 2,
    name: "Ali Rahman",
    department: "Marketing",
    nextSession: "2025-08-09 2:00 PM",
    totalSessions: 3,
    status: "Needs Attention",
    riskLevel: "High",
    lastSession: "2025-07-28",
    notes: "Experiencing work-related anxiety",
    assignedPrograms: ["Anxiety Management"]
  },
  {
    id: 3,
    name: "Omar Al-Zahra",
    department: "Sales",
    nextSession: "2025-08-10 11:00 AM",
    totalSessions: 8,
    status: "Stable",
    riskLevel: "Low",
    lastSession: "2025-08-03",
    notes: "Good progress with coping strategies",
    assignedPrograms: ["Work-Life Balance"]
  }
];

// Tenant companies for super admin
const mockTenants = [
  {
    id: 1,
    name: "TechCorp Solutions",
    domain: "techcorp.com",
    plan: "Enterprise",
    users: 523,
    maxUsers: 1000,
    status: "Active",
    billing: "Current",
    monthlyRevenue: 9999,
    joinDate: "2024-01-15",
    healthScore: 92
  },
  {
    id: 2,
    name: "HealthPlus Inc",
    domain: "healthplus.com",
    plan: "Professional",
    users: 248,
    maxUsers: 500,
    status: "Active",
    billing: "Current",
    monthlyRevenue: 4999,
    joinDate: "2024-03-22",
    healthScore: 88
  },
  {
    id: 3,
    name: "StartupHub",
    domain: "startuphub.io",
    plan: "Starter",
    users: 45,
    maxUsers: 100,
    status: "Trial",
    billing: "Trial",
    monthlyRevenue: 0,
    joinDate: "2025-07-20",
    healthScore: 76
  }
];

// Sessions for therapist
const mockSessions = [
  {
    id: 1,
    clientName: "Sarah Ahmad",
    date: "2025-08-08",
    time: "10:00 AM",
    type: "Individual",
    duration: 60,
    status: "Scheduled",
    location: "Online",
    notes: ""
  },
  {
    id: 2,
    clientName: "Ali Rahman",
    date: "2025-08-09",
    time: "2:00 PM",
    type: "Individual",
    duration: 45,
    status: "Scheduled",
    location: "Office",
    notes: ""
  },
  {
    id: 3,
    clientName: "Group Session",
    date: "2025-08-07",
    time: "3:00 PM",
    type: "Group",
    duration: 90,
    status: "Scheduled",
    location: "Conference Room",
    notes: "Stress management workshop"
  }
];

// Wellness activities
const mockActivities = [
  { id: 1, type: 'meditation', icon: '🧘', title: '5-min Morning Meditation', points: 20, duration: 5, completed: false },
  { id: 2, type: 'exercise', icon: '🏃', title: 'Quick Desk Stretches', points: 15, duration: 3, completed: true },
  { id: 3, type: 'hydration', icon: '💧', title: 'Water Break Reminder', points: 10, duration: 1, completed: false },
  { id: 4, type: 'breathing', icon: '🌬️', title: 'Deep Breathing Exercise', points: 15, duration: 2, completed: false },
  { id: 5, type: 'gratitude', icon: '🙏', title: 'Gratitude Journal', points: 25, duration: 5, completed: false }
];

// Wellness programs
const mockPrograms = [
  {
    id: 1,
    title: "Stress Management Mastery",
    category: "Mental Health",
    duration: "4 weeks",
    enrolled: 156,
    rating: 4.8,
    progress: 65,
    icon: "🧠",
    instructor: "Dr. Layla Mansour",
    modules: [
      { name: "Understanding Stress", completed: true },
      { name: "Coping Strategies", completed: true },
      { name: "Mindfulness Techniques", completed: false },
      { name: "Building Resilience", completed: false }
    ]
  },
  {
    id: 2,
    title: "Nutrition for Energy",
    category: "Physical Health",
    duration: "3 weeks",
    enrolled: 203,
    rating: 4.7,
    progress: 30,
    icon: "🥗",
    instructor: "Nutritionist Team",
    modules: [
      { name: "Balanced Diet Basics", completed: true },
      { name: "Meal Planning", completed: false },
      { name: "Healthy Snacking", completed: false }
    ]
  },
  {
    id: 3,
    title: "Better Sleep Blueprint",
    category: "Sleep Health",
    duration: "2 weeks",
    enrolled: 189,
    rating: 4.9,
    progress: 0,
    icon: "😴",
    instructor: "Sleep Specialist",
    modules: [
      { name: "Sleep Science", completed: false },
      { name: "Sleep Hygiene", completed: false }
    ]
  }
];

// Challenges
const mockChallenges = [
  {
    id: 1,
    title: "Step Champions",
    type: "Team",
    duration: "7 days left",
    participants: 234,
    progress: 65,
    icon: "👟",
    reward: 500,
    description: "Walk 10,000 steps daily as a team",
    leaderboard: [
      { rank: 1, name: "Marketing Team", score: 450000 },
      { rank: 2, name: "Engineering Team", score: 420000 },
      { rank: 3, name: "Sales Team", score: 380000 }
    ]
  },
  {
    id: 2,
    title: "Hydration Heroes",
    type: "Individual",
    duration: "3 days left",
    participants: 189,
    progress: 80,
    icon: "💧",
    reward: 300,
    description: "Drink 8 glasses of water daily"
  },
  {
    id: 3,
    title: "Mindful Minutes",
    type: "Team",
    duration: "Starting tomorrow",
    participants: 156,
    progress: 0,
    icon: "🧘",
    reward: 400,
    description: "Complete 10 minutes of meditation daily"
  }
];

// Rewards catalog
const mockRewards = [
  { id: 1, title: "Spa Day Voucher", points: 5000, category: "Wellness", icon: "🧖", stock: 5, popular: true },
  { id: 2, title: "Fitness Tracker", points: 3500, category: "Tech", icon: "⌚", stock: 10, popular: true },
  { id: 3, title: "Healthy Meal Subscription (1 Month)", points: 2500, category: "Nutrition", icon: "🥗", stock: 20, popular: false },
  { id: 4, title: "Meditation App Premium (1 Year)", points: 1500, category: "Mental Health", icon: "🧘", stock: 'Unlimited', popular: true },
  { id: 5, title: "Extra Day Off", points: 8000, category: "Time Off", icon: "🏖️", stock: 3, popular: true },
  { id: 6, title: "Gym Membership (3 Months)", points: 4000, category: "Fitness", icon: "💪", stock: 8, popular: false }
];

// Resources for therapist
const mockResources = [
  {
    id: 1,
    title: "Stress Management Techniques",
    type: "PDF",
    category: "Mental Health",
    uploadedDate: "2025-08-01",
    downloads: 45,
    size: "2.3 MB"
  },
  {
    id: 2,
    title: "Mindfulness Meditation Guide",
    type: "Video",
    category: "Meditation",
    uploadedDate: "2025-07-28",
    downloads: 67,
    size: "125 MB"
  },
  {
    id: 3,
    title: "Anxiety Workbook",
    type: "PDF",
    category: "Mental Health",
    uploadedDate: "2025-07-15",
    downloads: 89,
    size: "5.1 MB"
  }
];

// System metrics for super admin
const mockSystemMetrics = {
  totalUsers: 3847,
  activeUsers: 3245,
  totalTenants: 15,
  activeTenants: 14,
  systemUptime: 99.98,
  apiCalls: 1250000,
  dataStorage: "2.3 TB",
  monthlyRevenue: 47893,
  userGrowth: 12.5,
  engagementRate: 84.3
};

// API Keys for super admin
const mockApiKeys = [
  {
    id: 1,
    tenant: "TechCorp Solutions",
    key: "sk_live_4242...xyz9",
    created: "2025-01-15",
    lastUsed: "2 hours ago",
    status: "Active",
    usage: 125847
  },
  {
    id: 2,
    tenant: "HealthPlus Inc",
    key: "sk_live_8765...abc3",
    created: "2025-03-22",
    lastUsed: "5 minutes ago",
    status: "Active",
    usage: 89234
  },
  {
    id: 3,
    tenant: "StartupHub",
    key: "sk_test_1234...def6",
    created: "2025-07-20",
    lastUsed: "1 day ago",
    status: "Test",
    usage: 1234
  }
];

// Notifications
const mockNotifications = [
  {
    id: 1,
    title: 'Daily Check-in Reminder',
    message: 'Don\'t forget your wellness check-in!',
    type: 'info',
    read: false,
    timestamp: '2 hours ago'
  },
  {
    id: 2,
    title: 'New Challenge Available',
    message: 'Join the Mindful November challenge',
    type: 'success',
    read: false,
    timestamp: '5 hours ago'
  },
  {
    id: 3,
    title: 'Appointment Tomorrow',
    message: 'Session with Dr. Mansour at 2 PM',
    type: 'warning',
    read: true,
    timestamp: '1 day ago'
  }
];

// Color theme
const theme = {
  primary: '#FF6B6B',
  secondary: '#4ECDC4',
  accent: '#FFE66D',
  success: '#95E77E',
  warning: '#FFB347',
  danger: '#FF6B9D',
  info: '#7B68EE',
  dark: '#2D3436',
  light: '#F8F9FA',
  background: '#FFF8F3'
};

// Shared Components
const Card = ({ children, className = '', gradient = false, hover = true }) => (
  <div className={`
    ${gradient ? 'bg-gradient-to-br from-white to-orange-50' : 'bg-white'} 
    rounded-2xl shadow-lg ${hover ? 'hover:shadow-xl' : ''} transition-all duration-300 
    ${className}
  `}>
    {children}
  </div>
);

const Badge = ({ children, variant = 'default' }) => {
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-orange-100 text-orange-800',
    danger: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
    primary: 'bg-orange-100 text-orange-800'
  };
  
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
};

const ProgressBar = ({ value, max = 100, color = 'bg-gradient-to-r from-orange-400 to-pink-500', showLabel = false }) => (
  <div className="w-full">
    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
      <div 
        className={`${color} h-full rounded-full transition-all duration-500 relative`}
        style={{ width: `${(value / max) * 100}%` }}
      >
        {showLabel && (
          <span className="absolute right-2 top-0 text-white text-xs font-medium">
            {Math.round((value / max) * 100)}%
          </span>
        )}
      </div>
    </div>
  </div>
);

const StatCard = ({ icon, title, value, subtitle, trend, onClick, color = 'from-orange-400 to-pink-500' }) => (
  <Card className="p-6 cursor-pointer transform hover:scale-105 transition-transform" onClick={onClick}>
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 bg-gradient-to-br ${color} rounded-xl text-white`}>
        {icon}
      </div>
      {trend && (
        <Badge variant={trend.type === 'up' ? 'success' : trend.type === 'down' ? 'danger' : 'default'}>
          {trend.type === 'up' ? '↑' : trend.type === 'down' ? '↓' : '→'} {trend.value}
        </Badge>
      )}
    </div>
    <div className="space-y-1">
      <p className="text-sm text-gray-600">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
    </div>
  </Card>
);

const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const variants = {
    primary: 'bg-gradient-to-r from-orange-400 to-pink-500 text-white hover:shadow-lg',
    secondary: 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50',
    success: 'bg-gradient-to-r from-green-400 to-teal-500 text-white hover:shadow-lg',
    danger: 'bg-gradient-to-r from-red-400 to-pink-500 text-white hover:shadow-lg'
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  };
  
  return (
    <button
      className={`${variants[variant]} ${sizes[size]} rounded-xl font-medium transition-all ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// App Provider
const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [notifications, setNotifications] = useState(mockNotifications);
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Employee state
  const [activities, setActivities] = useState(mockActivities);
  const [programs, setPrograms] = useState(mockPrograms);
  const [challenges, setChallenges] = useState(mockChallenges);
  const [rewards, setRewards] = useState(mockRewards);

  // Admin state
  const [employees, setEmployees] = useState(mockEmployees);
  
  // Therapist state
  const [clients, setClients] = useState(mockClients);
  const [sessions, setSessions] = useState(mockSessions);
  const [resources, setResources] = useState(mockResources);
  
  // Super Admin state
  const [tenants, setTenants] = useState(mockTenants);
  const [apiKeys, setApiKeys] = useState(mockApiKeys);
  const [systemMetrics, setSystemMetrics] = useState(mockSystemMetrics);

  const login = (userType) => {
    setCurrentUser(mockUsers[userType]);
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setCurrentPage('login');
  };

  const navigate = (page) => {
    setCurrentPage(page);
  };

  const showNotification = (message, type = 'success') => {
    const notification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date()
    };
    setNotifications(prev => [notification, ...prev]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 3000);
  };

  const completeActivity = (activityId) => {
    setActivities(prev => prev.map(activity => 
      activity.id === activityId 
        ? { ...activity, completed: true }
        : activity
    ));
    const activity = activities.find(a => a.id === activityId);
    if (activity && currentUser.role === 'employee') {
      setCurrentUser(prev => ({
        ...prev,
        points: prev.points + activity.points
      }));
      showNotification(`+${activity.points} points earned! 🎉`);
    }
  };

  return (
    <AppContext.Provider value={{
      // Auth & Navigation
      currentUser, setCurrentUser,
      isAuthenticated, setIsAuthenticated,
      currentPage, navigate,
      login, logout,
      
      // UI State
      notifications, setNotifications,
      darkMode, setDarkMode,
      sidebarCollapsed, setSidebarCollapsed,
      showNotification,
      
      // Employee Data
      activities, setActivities, completeActivity,
      programs, setPrograms,
      challenges, setChallenges,
      rewards, setRewards,
      
      // Admin Data
      employees, setEmployees,
      
      // Therapist Data
      clients, setClients,
      sessions, setSessions,
      resources, setResources,
      
      // Super Admin Data
      tenants, setTenants,
      apiKeys, setApiKeys,
      systemMetrics, setSystemMetrics
    }}>
      {children}
    </AppContext.Provider>
  );
};

// Enhanced Header Component
const Header = ({ title }) => {
  const { currentUser, notifications, navigate, logout, darkMode, setDarkMode } = useContext(AppContext);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="bg-white border-b border-orange-100 sticky top-0 z-40">
      <div className="px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              {title}
            </h1>
            {currentUser && (
              <Badge variant="primary">
                {currentUser.level || currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}
              </Badge>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <div className="hidden md:flex items-center bg-gray-50 rounded-xl px-4 py-2">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent outline-none text-sm w-48"
              />
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5 text-gray-600" /> : <Moon className="w-5 h-5 text-gray-600" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors relative"
              >
                <Bell className="w-5 h-5 text-gray-600" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
                  <div className="p-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white">
                    <h3 className="font-semibold">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map(notif => (
                        <div key={notif.id} className={`p-4 border-b border-gray-100 hover:bg-gray-50 ${!notif.read ? 'bg-orange-50' : ''}`}>
                          <div className="flex items-start space-x-3">
                            <div className={`p-2 rounded-lg ${
                              notif.type === 'success' ? 'bg-green-100' :
                              notif.type === 'warning' ? 'bg-orange-100' :
                              notif.type === 'error' ? 'bg-red-100' : 'bg-blue-100'
                            }`}>
                              {notif.type === 'success' ? <CheckCircle className="w-4 h-4 text-green-600" /> :
                               notif.type === 'warning' ? <AlertCircle className="w-4 h-4 text-orange-600" /> :
                               notif.type === 'error' ? <XCircle className="w-4 h-4 text-red-600" /> :
                               <Info className="w-4 h-4 text-blue-600" />}
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-sm">{notif.title}</p>
                              <p className="text-xs text-gray-600 mt-1">{notif.message}</p>
                              <p className="text-xs text-gray-400 mt-1">{notif.timestamp}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 text-center text-gray-500">
                        <Bell className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                        <p className="text-sm">No notifications</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <div className="text-2xl">{currentUser?.avatar || '👤'}</div>
                <ChevronDown className="w-4 h-4 text-gray-600" />
              </button>
              
              {showProfile && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
                  <div className="p-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white">
                    <p className="font-semibold">{currentUser?.name}</p>
                    <p className="text-sm opacity-90">{currentUser?.email}</p>
                  </div>
                  <div className="p-2">
                    <button
                      onClick={() => navigate('profile')}
                      className="w-full flex items-center space-x-3 px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <User className="w-4 h-4 text-gray-600" />
                      <span className="text-sm">Profile</span>
                    </button>
                    <button
                      onClick={() => navigate('settings')}
                      className="w-full flex items-center space-x-3 px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <Settings className="w-4 h-4 text-gray-600" />
                      <span className="text-sm">Settings</span>
                    </button>
                    <hr className="my-2" />
                    <button
                      onClick={logout}
                      className="w-full flex items-center space-x-3 px-3 py-2 hover:bg-red-50 rounded-lg transition-colors text-red-600"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm">Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// Navigation Components
const EmployeeNavigation = () => {
  const { currentPage, navigate } = useContext(AppContext);
  
  const navItems = [
    { page: 'dashboard', icon: <Home className="w-5 h-5" />, label: 'Home' },
    { page: 'wellness', icon: <Heart className="w-5 h-5" />, label: 'Wellness' },
    { page: 'programs', icon: <BookOpen className="w-5 h-5" />, label: 'Programs' },
    { page: 'challenges', icon: <Trophy className="w-5 h-5" />, label: 'Challenges' },
    { page: 'rewards', icon: <Gift className="w-5 h-5" />, label: 'Rewards' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-40">
      <div className="flex justify-around max-w-md mx-auto">
        {navItems.map((item) => (
          <button
            key={item.page}
            onClick={() => navigate(item.page)}
            className={`flex flex-col items-center p-2 rounded-xl transition-all ${
              currentPage === item.page
                ? 'text-orange-500 bg-orange-50 scale-110'
                : 'text-gray-600 hover:text-orange-500'
            }`}
          >
            {item.icon}
            <span className="text-xs mt-1">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

const AdminSideNav = () => {
  const { currentPage, navigate, sidebarCollapsed, setSidebarCollapsed } = useContext(AppContext);
  
  const navItems = [
    { page: 'dashboard', icon: <BarChart className="w-5 h-5" />, label: 'Dashboard' },
    { page: 'employees', icon: <Users className="w-5 h-5" />, label: 'Employees' },
    { page: 'analytics', icon: <TrendingUp className="w-5 h-5" />, label: 'Analytics' },
    { page: 'programs', icon: <BookOpen className="w-5 h-5" />, label: 'Programs' },
    { page: 'challenges', icon: <Trophy className="w-5 h-5" />, label: 'Challenges' },
    { page: 'communications', icon: <MessageCircle className="w-5 h-5" />, label: 'Communications' },
    { page: 'reports', icon: <FileText className="w-5 h-5" />, label: 'Reports' }
  ];

  return (
    <nav className={`fixed left-0 top-0 h-full bg-white border-r border-gray-200 transition-all duration-300 z-30 ${
      sidebarCollapsed ? 'w-20' : 'w-64'
    }`}>
      <div className="p-4">
        <div className="flex items-center justify-between mb-8">
          <div className={`flex items-center space-x-3 ${sidebarCollapsed ? 'justify-center' : ''}`}>
            <div className="text-3xl">🌱</div>
            {!sidebarCollapsed && <span className="font-bold text-xl">BAYAN</span>}
          </div>
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
        
        <div className="space-y-2">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => navigate(item.page)}
              className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center' : 'space-x-3'} px-4 py-3 rounded-xl transition-all ${
                currentPage === item.page
                  ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {item.icon}
              {!sidebarCollapsed && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

const TherapistSideNav = () => {
  const { currentPage, navigate, sidebarCollapsed, setSidebarCollapsed } = useContext(AppContext);
  
  const navItems = [
    { page: 'dashboard', icon: <Home className="w-5 h-5" />, label: 'Dashboard' },
    { page: 'clients', icon: <Users className="w-5 h-5" />, label: 'My Clients' },
    { page: 'sessions', icon: <Calendar className="w-5 h-5" />, label: 'Sessions' },
    { page: 'resources', icon: <BookOpen className="w-5 h-5" />, label: 'Resources' },
    { page: 'notes', icon: <FileText className="w-5 h-5" />, label: 'Session Notes' },
    { page: 'programs', icon: <Brain className="w-5 h-5" />, label: 'Programs' }
  ];

  return (
    <nav className={`fixed left-0 top-0 h-full bg-white border-r border-gray-200 transition-all duration-300 z-30 ${
      sidebarCollapsed ? 'w-20' : 'w-64'
    }`}>
      <div className="p-4">
        <div className="flex items-center justify-between mb-8">
          <div className={`flex items-center space-x-3 ${sidebarCollapsed ? 'justify-center' : ''}`}>
            <div className="text-3xl">🩺</div>
            {!sidebarCollapsed && <span className="font-bold text-xl">Therapist Portal</span>}
          </div>
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
        
        <div className="space-y-2">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => navigate(item.page)}
              className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center' : 'space-x-3'} px-4 py-3 rounded-xl transition-all ${
                currentPage === item.page
                  ? 'bg-gradient-to-r from-teal-400 to-blue-500 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {item.icon}
              {!sidebarCollapsed && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

const SuperAdminSideNav = () => {
  const { currentPage, navigate, sidebarCollapsed, setSidebarCollapsed } = useContext(AppContext);
  
  const navItems = [
    { page: 'dashboard', icon: <Monitor className="w-5 h-5" />, label: 'Dashboard' },
    { page: 'tenants', icon: <Building className="w-5 h-5" />, label: 'Tenants' },
    { page: 'users', icon: <Users className="w-5 h-5" />, label: 'Users' },
    { page: 'billing', icon: <CreditCard className="w-5 h-5" />, label: 'Billing' },
    { page: 'api', icon: <Key className="w-5 h-5" />, label: 'API Keys' },
    { page: 'system', icon: <Server className="w-5 h-5" />, label: 'System' },
    { page: 'support', icon: <Headphones className="w-5 h-5" />, label: 'Support' }
  ];

  return (
    <nav className={`fixed left-0 top-0 h-full bg-white border-r border-gray-200 transition-all duration-300 z-30 ${
      sidebarCollapsed ? 'w-20' : 'w-64'
    }`}>
      <div className="p-4">
        <div className="flex items-center justify-between mb-8">
          <div className={`flex items-center space-x-3 ${sidebarCollapsed ? 'justify-center' : ''}`}>
            <div className="text-3xl">🛡️</div>
            {!sidebarCollapsed && <span className="font-bold text-xl">Super Admin</span>}
          </div>
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
        
        <div className="space-y-2">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => navigate(item.page)}
              className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center' : 'space-x-3'} px-4 py-3 rounded-xl transition-all ${
                currentPage === item.page
                  ? 'bg-gradient-to-r from-purple-400 to-indigo-500 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {item.icon}
              {!sidebarCollapsed && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

// Employee Pages
const EmployeeDashboard = () => {
  const { currentUser, setCurrentUser, activities, completeActivity, showNotification } = useContext(AppContext);
  const [showCheckinModal, setShowCheckinModal] = useState(false);
  const [checkinData, setCheckinData] = useState({
    mood: 3,
    energy: 3,
    stress: 2,
    sleep: 7,
    water: 1.5,
    steps: 5000,
    notes: ''
  });

  const handleCheckin = () => {
    showNotification('Daily check-in completed! +50 points 🎉');
    setShowCheckinModal(false);
    setCurrentUser(prev => ({ ...prev, points: prev.points + 50, streak: prev.streak + 1 }));
  };

  const moodEmojis = ['😢', '😕', '😐', '🙂', '😄'];
  const energyIcons = ['🔋', '⚡', '💪', '🚀', '⭐'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 pb-20">
      <Header title="Wellness Dashboard" />
      
      <div className="p-4 md:p-6 space-y-6">
        {/* Welcome Section */}
        <Card gradient className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Good morning, {currentUser?.name?.split(' ')[0]}! ☀️
              </h2>
              <p className="text-gray-600">Ready to boost your wellness today?</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                {currentUser?.points}
              </div>
              <div className="text-sm text-gray-600">Wellness Points</div>
              <div className="flex items-center space-x-1 mt-2">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-sm font-medium">{currentUser?.streak} day streak</span>
              </div>
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
            <Button onClick={() => setShowCheckinModal(true)} className="flex flex-col items-center">
              <CheckCircle className="w-6 h-6 mb-2" />
              <span className="text-sm">Check-in</span>
            </Button>
            <Button variant="secondary" className="flex flex-col items-center">
              <Brain className="w-6 h-6 mb-2" />
              <span className="text-sm">Meditate</span>
            </Button>
            <Button variant="secondary" className="flex flex-col items-center">
              <Activity className="w-6 h-6 mb-2" />
              <span className="text-sm">Exercise</span>
            </Button>
            <Button variant="secondary" className="flex flex-col items-center">
              <Coffee className="w-6 h-6 mb-2" />
              <span className="text-sm">Break</span>
            </Button>
          </div>
        </Card>

        {/* Wellness Score */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Overall Wellness</h3>
            <div className="text-center">
              <div className="text-5xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                {currentUser?.wellness?.overall}%
              </div>
              <p className="text-gray-600 mt-2">Great progress!</p>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Wellness Areas</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Physical</span>
                  <span>{currentUser?.wellness?.physical}%</span>
                </div>
                <ProgressBar value={currentUser?.wellness?.physical} />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Mental</span>
                  <span>{currentUser?.wellness?.mental}%</span>
                </div>
                <ProgressBar value={currentUser?.wellness?.mental} color="bg-gradient-to-r from-purple-400 to-indigo-500" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Social</span>
                  <span>{currentUser?.wellness?.social}%</span>
                </div>
                <ProgressBar value={currentUser?.wellness?.social} color="bg-gradient-to-r from-green-400 to-teal-500" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Achievements</h3>
            <div className="space-y-3">
              {currentUser?.badges?.map((badge, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium">{badge}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Daily Activities */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Today's Activities</h3>
            <Badge variant="primary">{activities.filter(a => a.completed).length}/{activities.length} completed</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className={`p-4 border rounded-xl transition-all ${
                  activity.completed 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-white border-gray-200 hover:border-orange-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="text-2xl">{activity.icon}</div>
                    <div>
                      <h4 className="font-medium text-sm">{activity.title}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500">{activity.duration} min</span>
                        <Badge variant="info">+{activity.points} pts</Badge>
                      </div>
                    </div>
                  </div>
                  {!activity.completed && (
                    <button
                      onClick={() => completeActivity(activity.id)}
                      className="p-2 hover:bg-orange-100 rounded-lg transition-colors"
                    >
                      <CheckCircle className="w-5 h-5 text-orange-500" />
                    </button>
                  )}
                  {activity.completed && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Check-in Modal */}
      {showCheckinModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Daily Wellness Check-in</h2>
              <button onClick={() => setShowCheckinModal(false)}>
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Mood */}
              <div>
                <label className="block text-sm font-medium mb-3">How are you feeling today?</label>
                <div className="flex justify-between">
                  {moodEmojis.map((emoji, index) => (
                    <button
                      key={index}
                      onClick={() => setCheckinData(prev => ({ ...prev, mood: index + 1 }))}
                      className={`text-3xl p-3 rounded-xl transition-all ${
                        checkinData.mood === index + 1 
                          ? 'bg-orange-100 scale-125' 
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Energy */}
              <div>
                <label className="block text-sm font-medium mb-3">Energy Level</label>
                <div className="flex justify-between">
                  {energyIcons.map((icon, index) => (
                    <button
                      key={index}
                      onClick={() => setCheckinData(prev => ({ ...prev, energy: index + 1 }))}
                      className={`text-2xl p-3 rounded-xl transition-all ${
                        checkinData.energy === index + 1 
                          ? 'bg-yellow-100 scale-125' 
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sleep */}
              <div>
                <label className="block text-sm font-medium mb-3">
                  Sleep Duration: {checkinData.sleep} hours
                </label>
                <input
                  type="range"
                  min="3"
                  max="12"
                  value={checkinData.sleep}
                  onChange={(e) => setCheckinData(prev => ({ ...prev, sleep: parseInt(e.target.value) }))}
                  className="w-full"
                />
              </div>

              {/* Water */}
              <div>
                <label className="block text-sm font-medium mb-3">
                  Water Intake: {checkinData.water}L
                </label>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="secondary"
                    onClick={() => setCheckinData(prev => ({ ...prev, water: Math.max(0, prev.water - 0.5) }))}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <div className="flex-1">
                    <ProgressBar 
                      value={checkinData.water} 
                      max={4} 
                      color="bg-gradient-to-r from-blue-400 to-cyan-500"
                    />
                  </div>
                  <Button
                    variant="secondary"
                    onClick={() => setCheckinData(prev => ({ ...prev, water: Math.min(4, prev.water + 0.5) }))}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium mb-3">Additional Notes (Optional)</label>
                <textarea
                  value={checkinData.notes}
                  onChange={(e) => setCheckinData(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="How was your day? Any challenges or wins?"
                  className="w-full p-3 border border-gray-300 rounded-xl resize-none h-24"
                />
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <Button
                variant="secondary"
                onClick={() => setShowCheckinModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCheckin}
                className="flex-1"
              >
                Submit Check-in
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

const WellnessHub = () => {
  const { currentUser } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('overview');

  const moodData = [
    { day: 'Mon', mood: 3.2, energy: 3.5, stress: 2.8 },
    { day: 'Tue', mood: 3.5, energy: 3.8, stress: 2.5 },
    { day: 'Wed', mood: 2.8, energy: 2.9, stress: 3.5 },
    { day: 'Thu', mood: 3.0, energy: 3.2, stress: 3.2 },
    { day: 'Fri', mood: 3.8, energy: 3.9, stress: 2.2 },
    { day: 'Sat', mood: 4.2, energy: 4.3, stress: 1.8 },
    { day: 'Sun', mood: 4.0, energy: 4.1, stress: 1.9 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 pb-20">
      <Header title="Wellness Hub" />
      
      <div className="p-4 md:p-6 space-y-6">
        {/* Tab Navigation */}
        <div className="flex space-x-2 overflow-x-auto">
          {['overview', 'physical', 'mental', 'social', 'sleep'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
                activeTab === tab 
                  ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content based on active tab */}
        {activeTab === 'overview' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatCard
                icon={<Heart className="w-6 h-6" />}
                title="Overall Wellness"
                value={`${currentUser?.wellness?.overall}%`}
                trend={{ type: 'up', value: '+5%' }}
                color="from-pink-400 to-red-500"
              />
              <StatCard
                icon={<Activity className="w-6 h-6" />}
                title="Weekly Activity"
                value="24 hrs"
                subtitle="Goal: 30 hrs"
                color="from-green-400 to-teal-500"
              />
              <StatCard
                icon={<Brain className="w-6 h-6" />}
                title="Mindfulness"
                value="45 min"
                subtitle="This week"
                color="from-purple-400 to-indigo-500"
              />
              <StatCard
                icon={<Users className="w-6 h-6" />}
                title="Team Rank"
                value="#3"
                trend={{ type: 'up', value: '+2' }}
                color="from-blue-400 to-cyan-500"
              />
            </div>

            {/* Mood Trends */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Weekly Mood Trends</h3>
              <div className="h-64">
                <div className="flex justify-between items-end h-full">
                  {moodData.map((day) => (
                    <div key={day.day} className="flex-1 flex flex-col items-center">
                      <div className="flex flex-col items-center flex-1 justify-end w-full px-1">
                        <div 
                          className="w-full bg-gradient-to-t from-orange-400 to-pink-500 rounded-t-lg transition-all hover:opacity-80"
                          style={{ height: `${(day.mood / 5) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-xs mt-2 text-gray-600">{day.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
};

const ProgramsPage = () => {
  const { programs, showNotification } = useContext(AppContext);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Mental Health', 'Physical Health', 'Sleep Health'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 pb-20">
      <Header title="Wellness Programs" />
      
      <div className="p-4 md:p-6 space-y-6">
        {/* Categories */}
        <div className="flex space-x-2 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {programs
            .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
            .map((program) => (
              <Card key={program.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{program.icon}</div>
                  <Badge variant={program.progress > 0 ? 'success' : 'default'}>
                    {program.progress > 0 ? `${program.progress}%` : 'New'}
                  </Badge>
                </div>
                <h4 className="font-semibold mb-2">{program.title}</h4>
                <p className="text-sm text-gray-600 mb-2">by {program.instructor}</p>
                <div className="flex items-center space-x-3 text-sm text-gray-600 mb-4">
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {program.duration}
                  </span>
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {program.enrolled}
                  </span>
                </div>
                {program.progress > 0 ? (
                  <>
                    <ProgressBar value={program.progress} />
                    <Button variant="secondary" className="w-full mt-4">
                      Continue
                    </Button>
                  </>
                ) : (
                  <Button className="w-full" onClick={() => showNotification('Enrolled in program! 🎓')}>
                    Enroll Now
                  </Button>
                )}
              </Card>
            ))}
        </div>
      </div>
    </div>
  );
};

const ChallengesPage = () => {
  const { challenges, showNotification } = useContext(AppContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 pb-20">
      <Header title="Challenges" />
      
      <div className="p-4 md:p-6 space-y-6">
        {/* Active Challenge */}
        <Card gradient className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <Badge variant="success">Active Challenge</Badge>
              <h3 className="text-xl font-bold mt-2">{challenges[0].title}</h3>
              <p className="text-gray-600">{challenges[0].description}</p>
            </div>
            <div className="text-5xl">{challenges[0].icon}</div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Your Progress</span>
              <span className="font-medium">{challenges[0].progress}%</span>
            </div>
            <ProgressBar value={challenges[0].progress} />
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">3rd</div>
              <div className="text-xs text-gray-600">Your Rank</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">{challenges[0].duration}</div>
              <div className="text-xs text-gray-600">Time Left</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-500">{challenges[0].reward}</div>
              <div className="text-xs text-gray-600">Points Reward</div>
            </div>
          </div>
        </Card>

        {/* Available Challenges */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Join a Challenge</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {challenges.slice(1).map((challenge) => (
              <Card key={challenge.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{challenge.icon}</div>
                  <Badge variant={challenge.type === 'Team' ? 'info' : 'primary'}>
                    {challenge.type}
                  </Badge>
                </div>
                <h4 className="font-semibold mb-2">{challenge.title}</h4>
                <p className="text-sm text-gray-600 mb-4">{challenge.description}</p>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    {challenge.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    {challenge.participants} participants
                  </div>
                  <div className="flex items-center">
                    <Gift className="w-4 h-4 mr-2" />
                    {challenge.reward} points reward
                  </div>
                </div>
                <Button className="w-full" onClick={() => showNotification(`Joined ${challenge.title}! 🎉`)}>
                  Join Challenge
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const RewardsPage = () => {
  const { currentUser, rewards, showNotification } = useContext(AppContext);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Wellness', 'Tech', 'Nutrition', 'Time Off', 'Fitness'];

  const redeemReward = (reward) => {
    if (currentUser.points >= reward.points) {
      showNotification(`${reward.title} redeemed successfully! 🎁`);
    } else {
      showNotification(`Need ${reward.points - currentUser.points} more points`, 'warning');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 pb-20">
      <Header title="Rewards Store" />
      
      <div className="p-4 md:p-6 space-y-6">
        {/* Points Balance */}
        <Card gradient className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium mb-2">Your Balance</h3>
              <div className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                {currentUser?.points} points
              </div>
            </div>
            <div className="text-right">
              <Badge variant="success">{currentUser?.level} Member</Badge>
              <p className="text-sm text-gray-600 mt-2">Next level: 500 pts</p>
              <ProgressBar value={currentUser?.points % 1000} max={1000} />
            </div>
          </div>
        </Card>

        {/* Categories */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Rewards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rewards
            .filter(r => selectedCategory === 'All' || r.category === selectedCategory)
            .map((reward) => (
              <Card key={reward.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{reward.icon}</div>
                  {reward.popular && <Badge variant="warning">Popular</Badge>}
                </div>
                <h4 className="font-semibold mb-2">{reward.title}</h4>
                <p className="text-sm text-gray-600 mb-4">{reward.category}</p>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-2xl font-bold text-orange-500">{reward.points} pts</div>
                  <div className="text-sm text-gray-500">
                    {reward.stock === 'Unlimited' ? 'Unlimited' : `${reward.stock} left`}
                  </div>
                </div>
                <Button
                  onClick={() => redeemReward(reward)}
                  disabled={currentUser?.points < reward.points}
                  className={`w-full ${
                    currentUser?.points < reward.points ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {currentUser?.points >= reward.points ? 'Redeem' : 'Insufficient Points'}
                </Button>
              </Card>
            ))}
        </div>
      </div>
    </div>
  );
};

// Admin Pages
const AdminDashboard = () => {
  const { employees, showNotification } = useContext(AppContext);
  
  const stats = [
    { icon: <Users className="w-6 h-6" />, title: "Total Employees", value: "248", trend: { type: 'up', value: '+12' }, color: 'from-blue-400 to-indigo-500' },
    { icon: <Activity className="w-6 h-6" />, title: "Avg Wellness Score", value: "76%", trend: { type: 'up', value: '+5%' }, color: 'from-green-400 to-teal-500' },
    { icon: <Heart className="w-6 h-6" />, title: "Engagement Rate", value: "84%", trend: { type: 'up', value: '+3%' }, color: 'from-pink-400 to-red-500' },
    { icon: <TrendingUp className="w-6 h-6" />, title: "ROI", value: "$2.4M", trend: { type: 'up', value: '+18%' }, color: 'from-purple-400 to-indigo-500' }
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 ${!sidebarCollapsed ? 'ml-64' : 'ml-20'}`}>
      <Header title="Admin Dashboard" />
      
      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Department Overview */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Department Wellness Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {['Marketing', 'Engineering', 'Sales', 'HR'].map((dept) => (
              <div key={dept} className="p-4 bg-gray-50 rounded-xl">
                <h4 className="font-medium mb-2">{dept}</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Wellness</span>
                    <span className="font-medium">78%</span>
                  </div>
                  <ProgressBar value={78} />
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>45 employees</span>
                    <span>↑ 3%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">At-Risk Employees</h3>
            <div className="space-y-3">
              {employees.filter(e => e.risk === 'high').map((emp) => (
                <div key={emp.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div>
                    <p className="font-medium">{emp.name}</p>
                    <p className="text-sm text-gray-600">{emp.department}</p>
                  </div>
                  <Button size="sm" onClick={() => showNotification('Intervention scheduled')}>
                    Intervene
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button className="w-full" onClick={() => showNotification('Challenge created!')}>
                Create Challenge
              </Button>
              <Button variant="secondary" className="w-full">
                Send Announcement
              </Button>
              <Button variant="secondary" className="w-full">
                Generate Report
              </Button>
              <Button variant="secondary" className="w-full">
                Schedule Webinar
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const EmployeesPage = () => {
  const { employees, showNotification } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 ml-64`}>
      <Header title="Employee Management" />
      
      <div className="p-6 space-y-6">
        {/* Search and Filters */}
        <Card className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1 flex items-center bg-gray-50 rounded-xl px-4 py-2">
              <Search className="w-5 h-5 text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent outline-none flex-1"
              />
            </div>
            <Button variant="secondary">
              <Filter className="w-5 h-5 mr-2" />
              Filters
            </Button>
            <Button>
              <Download className="w-5 h-5 mr-2" />
              Export
            </Button>
          </div>
        </Card>

        {/* Employees Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Wellness Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Check-in</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Risk Level</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Streak</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredEmployees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium">{emp.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{emp.department}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="mr-2">{emp.wellness}%</span>
                        <div className="w-20">
                          <ProgressBar value={emp.wellness} />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {emp.lastCheckin}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={
                        emp.risk === 'high' ? 'danger' : 
                        emp.risk === 'medium' ? 'warning' : 'success'
                      }>
                        {emp.risk}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Flame className="w-4 h-4 text-orange-500 mr-1" />
                        {emp.streak}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Button size="sm" variant="secondary" onClick={() => showNotification('Viewing employee details')}>
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

// Therapist Pages
const TherapistDashboard = () => {
  const { currentUser, clients, sessions } = useContext(AppContext);
  
  const stats = [
    { icon: <Users className="w-6 h-6" />, title: "Active Clients", value: currentUser?.activeClients, color: 'from-blue-400 to-indigo-500' },
    { icon: <Calendar className="w-6 h-6" />, title: "Sessions This Week", value: "12", color: 'from-green-400 to-teal-500' },
    { icon: <Star className="w-6 h-6" />, title: "Rating", value: currentUser?.rating, color: 'from-yellow-400 to-orange-500' },
    { icon: <Brain className="w-6 h-6" />, title: "Programs Active", value: "4", color: 'from-purple-400 to-pink-500' }
  ];

  const upcomingSessions = sessions.filter(s => s.status === 'Scheduled').slice(0, 3);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 ml-64`}>
      <Header title="Therapist Dashboard" />
      
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Today's Schedule */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Today's Schedule</h3>
          <div className="space-y-3">
            {upcomingSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-4">
                  <div className="text-2xl">👤</div>
                  <div>
                    <p className="font-medium">{session.clientName}</p>
                    <p className="text-sm text-gray-600">{session.time} • {session.duration} min • {session.location}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="secondary">
                    <Video className="w-4 h-4 mr-1" />
                    Join
                  </Button>
                  <Button size="sm" variant="secondary">
                    Notes
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* High-Risk Clients */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Clients Needing Attention</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {clients.filter(c => c.riskLevel === 'High').map((client) => (
              <div key={client.id} className="p-4 bg-red-50 rounded-xl border border-red-200">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium">{client.name}</p>
                    <p className="text-sm text-gray-600">{client.department}</p>
                    <p className="text-sm text-red-600 mt-2">{client.notes}</p>
                  </div>
                  <Badge variant="danger">High Risk</Badge>
                </div>
                <div className="flex space-x-2 mt-3">
                  <Button size="sm">Schedule Session</Button>
                  <Button size="sm" variant="secondary">View History</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

const ClientsPage = () => {
  const { clients, showNotification } = useContext(AppContext);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 ml-64`}>
      <Header title="My Clients" />
      
      <div className="p-6 space-y-6">
        <Card className="overflow-hidden">
          <div className="p-4 border-b">
            <h3 className="text-lg font-semibold">Client List</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sessions</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Risk Level</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Next Session</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {clients.map((client) => (
                  <tr key={client.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium">{client.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{client.department}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{client.totalSessions}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={
                        client.status === 'Improving' ? 'success' :
                        client.status === 'Stable' ? 'info' : 'warning'
                      }>
                        {client.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={
                        client.riskLevel === 'High' ? 'danger' :
                        client.riskLevel === 'Medium' ? 'warning' : 'success'
                      }>
                        {client.riskLevel}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{client.nextSession}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="secondary">View</Button>
                        <Button size="sm" onClick={() => showNotification('Session scheduled!')}>
                          Schedule
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

const SessionsPage = () => {
  const { sessions, showNotification } = useContext(AppContext);
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 ml-64`}>
      <Header title="Sessions Management" />
      
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Upcoming Sessions</h2>
          <Button onClick={() => setShowAddModal(true)}>
            <Plus className="w-5 h-5 mr-2" />
            Schedule Session
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sessions.map((session) => (
            <Card key={session.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <Badge variant={session.type === 'Group' ? 'info' : 'primary'}>
                  {session.type}
                </Badge>
                <Badge variant={session.status === 'Scheduled' ? 'success' : 'default'}>
                  {session.status}
                </Badge>
              </div>
              <h4 className="font-semibold mb-2">{session.clientName}</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {session.date}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {session.time} • {session.duration} min
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  {session.location}
                </div>
              </div>
              {session.notes && (
                <p className="text-sm text-gray-500 mt-3 italic">{session.notes}</p>
              )}
              <div className="flex space-x-2 mt-4">
                <Button size="sm" className="flex-1">
                  {session.location === 'Online' ? 'Join' : 'Details'}
                </Button>
                <Button size="sm" variant="secondary" className="flex-1">
                  Reschedule
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

const ResourcesPage = () => {
  const { resources, showNotification } = useContext(AppContext);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 ml-64`}>
      <Header title="Resources Library" />
      
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Therapeutic Resources</h2>
          <Button>
            <Upload className="w-5 h-5 mr-2" />
            Upload Resource
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {resources.map((resource) => (
            <Card key={resource.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${
                  resource.type === 'PDF' ? 'bg-red-100' :
                  resource.type === 'Video' ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  <FileText className="w-6 h-6 text-gray-700" />
                </div>
                <Badge variant="default">{resource.type}</Badge>
              </div>
              <h4 className="font-semibold mb-2">{resource.title}</h4>
              <p className="text-sm text-gray-600 mb-4">{resource.category}</p>
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex justify-between">
                  <span>Size:</span>
                  <span>{resource.size}</span>
                </div>
                <div className="flex justify-between">
                  <span>Downloads:</span>
                  <span>{resource.downloads}</span>
                </div>
                <div className="flex justify-between">
                  <span>Uploaded:</span>
                  <span>{resource.uploadedDate}</span>
                </div>
              </div>
              <div className="flex space-x-2 mt-4">
                <Button size="sm" className="flex-1">
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
                <Button size="sm" variant="secondary" className="flex-1">
                  <Send className="w-4 h-4 mr-1" />
                  Share
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

// Super Admin Pages
const SuperAdminDashboard = () => {
  const { systemMetrics, tenants } = useContext(AppContext);
  
  const stats = [
    { icon: <Building className="w-6 h-6" />, title: "Total Tenants", value: systemMetrics.totalTenants, trend: { type: 'up', value: '+2' }, color: 'from-purple-400 to-indigo-500' },
    { icon: <Users className="w-6 h-6" />, title: "Total Users", value: systemMetrics.totalUsers.toLocaleString(), trend: { type: 'up', value: `+${systemMetrics.userGrowth}%` }, color: 'from-blue-400 to-cyan-500' },
    { icon: <DollarSign className="w-6 h-6" />, title: "Monthly Revenue", value: `$${systemMetrics.monthlyRevenue.toLocaleString()}`, trend: { type: 'up', value: '+22%' }, color: 'from-green-400 to-teal-500' },
    { icon: <Server className="w-6 h-6" />, title: "System Uptime", value: `${systemMetrics.systemUptime}%`, color: 'from-orange-400 to-red-500' }
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 ml-64`}>
      <Header title="Platform Overview" />
      
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* System Health */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">System Health</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>API Performance</span>
                <span className="font-medium">Excellent</span>
              </div>
              <ProgressBar value={98} color="bg-gradient-to-r from-green-400 to-teal-500" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Database Load</span>
                <span className="font-medium">Normal</span>
              </div>
              <ProgressBar value={45} color="bg-gradient-to-r from-blue-400 to-cyan-500" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Storage Usage</span>
                <span className="font-medium">{systemMetrics.dataStorage}</span>
              </div>
              <ProgressBar value={67} color="bg-gradient-to-r from-orange-400 to-yellow-500" />
            </div>
          </div>
        </Card>

        {/* Top Tenants */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Top Tenants</h3>
          <div className="space-y-3">
            {tenants.slice(0, 3).map((tenant) => (
              <div key={tenant.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-xl flex items-center justify-center text-white font-bold">
                    {tenant.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{tenant.name}</p>
                    <p className="text-sm text-gray-600">{tenant.plan} • {tenant.users} users</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">${tenant.monthlyRevenue}</p>
                  <Badge variant={tenant.status === 'Active' ? 'success' : 'warning'}>
                    {tenant.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

const TenantsPage = () => {
  const { tenants, showNotification } = useContext(AppContext);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 ml-64`}>
      <Header title="Tenant Management" />
      
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">All Tenants</h2>
          <Button>
            <Plus className="w-5 h-5 mr-2" />
            Add Tenant
          </Button>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Company</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Domain</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Plan</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Users</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Health</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tenants.map((tenant) => (
                  <tr key={tenant.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium">{tenant.name}</div>
                      <div className="text-sm text-gray-500">Since {tenant.joinDate}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{tenant.domain}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={tenant.plan === 'Enterprise' ? 'primary' : tenant.plan === 'Professional' ? 'info' : 'default'}>
                        {tenant.plan}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {tenant.users}/{tenant.maxUsers}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-medium">
                      ${tenant.monthlyRevenue}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="mr-2">{tenant.healthScore}%</span>
                        <div className="w-16">
                          <ProgressBar value={tenant.healthScore} />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={
                        tenant.status === 'Active' ? 'success' : 
                        tenant.status === 'Trial' ? 'warning' : 'default'
                      }>
                        {tenant.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Button size="sm" variant="secondary">
                        Manage
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

const ApiKeysPage = () => {
  const { apiKeys, showNotification } = useContext(AppContext);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 ml-64`}>
      <Header title="API Key Management" />
      
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">API Keys</h2>
          <Button onClick={() => showNotification('API key generated!')}>
            <Key className="w-5 h-5 mr-2" />
            Generate Key
          </Button>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Key ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tenant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Used</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Usage</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {apiKeys.map((key) => (
                  <tr key={key.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-sm">{key.key}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{key.tenant}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{key.created}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{key.lastUsed}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{key.usage.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={key.status === 'Active' ? 'success' : key.status === 'Test' ? 'warning' : 'default'}>
                        {key.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="secondary">
                          <RefreshCw className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="danger">
                          <Lock className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

// Profile Page (shared)
const ProfilePage = () => {
  const { currentUser, logout } = useContext(AppContext);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 ${
      currentUser?.role === 'employee' ? 'pb-20' : 'ml-64'
    }`}>
      <Header title="Profile" />
      
      <div className="p-6">
        <Card className="max-w-2xl mx-auto p-8">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">{currentUser?.avatar}</div>
            <h2 className="text-2xl font-bold mb-2">{currentUser?.name}</h2>
            <p className="text-gray-600">{currentUser?.email}</p>
            <Badge variant="primary" className="mt-2">
              {currentUser?.role.charAt(0).toUpperCase() + currentUser?.role.slice(1)}
            </Badge>
          </div>

          <div className="space-y-4">
            {currentUser?.role === 'employee' && (
              <>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Department</span>
                  <span>{currentUser.department}</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Manager</span>
                  <span>{currentUser.manager}</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Points</span>
                  <span className="font-bold text-orange-500">{currentUser.points}</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Streak</span>
                  <span className="flex items-center">
                    <Flame className="w-4 h-4 text-orange-500 mr-1" />
                    {currentUser.streak} days
                  </span>
                </div>
              </>
            )}

            {currentUser?.role === 'therapist' && (
              <>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Specialization</span>
                  <span>{currentUser.specialization}</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">License</span>
                  <span>{currentUser.licenseNumber}</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Total Sessions</span>
                  <span>{currentUser.totalSessions}</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Rating</span>
                  <span className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-500 mr-1" />
                    {currentUser.rating}
                  </span>
                </div>
              </>
            )}

            {currentUser?.role === 'admin' && (
              <>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Department</span>
                  <span>{currentUser.department}</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Team Size</span>
                  <span>{currentUser.teamSize} employees</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Active Campaigns</span>
                  <span>{currentUser.activeCampaigns}</span>
                </div>
              </>
            )}

            {currentUser?.role === 'superadmin' && (
              <>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Company</span>
                  <span>{currentUser.company}</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Title</span>
                  <span>{currentUser.title}</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Total Tenants</span>
                  <span>{currentUser.totalTenants}</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-medium">Active Users</span>
                  <span>{currentUser.activeUsers}</span>
                </div>
              </>
            )}
          </div>

          <div className="mt-8 space-y-3">
            <Button variant="secondary" className="w-full">
              <Settings className="w-5 h-5 mr-2" />
              Settings
            </Button>
            <Button variant="danger" className="w-full" onClick={logout}>
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

// Login Page
const Login = () => {
  const { login } = useContext(AppContext);
  const [userType, setUserType] = useState('employee');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      login(userType);
      setIsLoading(false);
    }, 1000);
  };

  const userTypes = [
    { value: 'employee', label: 'Employee', icon: '👤', color: 'from-blue-400 to-indigo-500', description: 'Track wellness, join challenges, earn rewards' },
    { value: 'admin', label: 'HR Admin', icon: '👔', color: 'from-green-400 to-teal-500', description: 'Manage employees, create programs, view analytics' },
    { value: 'therapist', label: 'Therapist', icon: '🩺', color: 'from-purple-400 to-pink-500', description: 'Manage clients, schedule sessions, share resources' },
    { value: 'superadmin', label: 'Super Admin', icon: '🛡️', color: 'from-orange-400 to-red-500', description: 'Platform management, billing, system monitoring' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="p-8">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">🌱</div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              BAYAN Wellness
            </h1>
            <p className="text-gray-600 mt-2">Your journey to wellness starts here</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Select User Type</label>
              <div className="grid grid-cols-2 gap-3">
                {userTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setUserType(type.value)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      userType === type.value 
                        ? 'border-orange-500 bg-orange-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">{type.icon}</div>
                    <div className="text-sm font-medium">{type.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Role Info */}
            <div className={`p-4 rounded-xl bg-gradient-to-r ${
              userTypes.find(t => t.value === userType)?.color
            }`}>
              <div className="text-white">
                <p className="font-semibold mb-1">
                  {userTypes.find(t => t.value === userType)?.label} Portal
                </p>
                <p className="text-sm opacity-90">
                  {userTypes.find(t => t.value === userType)?.description}
                </p>
              </div>
            </div>

            <Button
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full"
              size="lg"
            >
              {isLoading ? 'Logging in...' : `Continue as ${userTypes.find(t => t.value === userType)?.label}`}
            </Button>
          </div>

          <div className="mt-6 text-center text-xs text-gray-500">
            Demo Mode - All features available for testing
          </div>
        </Card>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

const AppContent = () => {
  const { isAuthenticated, currentPage, currentUser, sidebarCollapsed } = useContext(AppContext);

  const renderPage = () => {
    if (!isAuthenticated) return <Login />;
    
    if (currentPage === 'profile') return <ProfilePage />;
    
    const isEmployee = currentUser?.role === 'employee';
    const isAdmin = currentUser?.role === 'admin';
    const isTherapist = currentUser?.role === 'therapist';
    const isSuperAdmin = currentUser?.role === 'superadmin';
    
    // Employee Pages
    if (isEmployee) {
      switch (currentPage) {
        case 'dashboard': return <EmployeeDashboard />;
        case 'wellness': return <WellnessHub />;
        case 'programs': return <ProgramsPage />;
        case 'challenges': return <ChallengesPage />;
        case 'rewards': return <RewardsPage />;
        default: return <EmployeeDashboard />;
      }
    }
    
    // Admin Pages
    if (isAdmin) {
      switch (currentPage) {
        case 'dashboard': return <AdminDashboard />;
        case 'employees': return <EmployeesPage />;
        case 'analytics': return <AdminDashboard />;
        case 'programs': return <ProgramsPage />;
        case 'challenges': return <ChallengesPage />;
        case 'communications': return <AdminDashboard />;
        case 'reports': return <AdminDashboard />;
        default: return <AdminDashboard />;
      }
    }
    
    // Therapist Pages
    if (isTherapist) {
      switch (currentPage) {
        case 'dashboard': return <TherapistDashboard />;
        case 'clients': return <ClientsPage />;
        case 'sessions': return <SessionsPage />;
        case 'resources': return <ResourcesPage />;
        case 'notes': return <SessionsPage />;
        case 'programs': return <ProgramsPage />;
        default: return <TherapistDashboard />;
      }
    }
    
    // Super Admin Pages
    if (isSuperAdmin) {
      switch (currentPage) {
        case 'dashboard': return <SuperAdminDashboard />;
        case 'tenants': return <TenantsPage />;
        case 'users': return <TenantsPage />;
        case 'billing': return <TenantsPage />;
        case 'api': return <ApiKeysPage />;
        case 'system': return <SuperAdminDashboard />;
        case 'support': return <SuperAdminDashboard />;
        default: return <SuperAdminDashboard />;
      }
    }
    
    return <EmployeeDashboard />;
  };

  return (
    <div className="font-sans">
      {renderPage()}
      {isAuthenticated && currentUser?.role === 'employee' && <EmployeeNavigation />}
      {isAuthenticated && currentUser?.role === 'admin' && <AdminSideNav />}
      {isAuthenticated && currentUser?.role === 'therapist' && <TherapistSideNav />}
      {isAuthenticated && currentUser?.role === 'superadmin' && <SuperAdminSideNav />}
    </div>
  );
};

export default App;