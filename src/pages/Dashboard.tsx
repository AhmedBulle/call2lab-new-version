import React, { useState } from 'react';
import { 
  Calendar, 
  Users, 
  TrendingUp, 
  Activity, 
  Clock, 
  Award, 
  Microscope, 
  BarChart3,
  HeartPulse,
  TestTube,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  Filter,
  Download,
  MapPin,
  Phone,
  Stethoscope
} from 'lucide-react';

// Type definitions for medical tests
interface DashboardStats {
  totalTests: number;
  completedTests: number;
  pendingTests: number;
  scheduledTests: number;
  averageReportTime: number; // in hours
  homeCollection: number;
  totalPatients: number;
  activePatients: number;
}

interface MedicalTest {
  id: number;
  name: string;
  date: string;
  patientName: string;
  status: 'completed' | 'pending' | 'scheduled' | 'sample_collected';
  testType: 'blood' | 'urine' | 'imaging' | 'cardiac' | 'other';
  reportReady?: boolean;
}

interface UpcomingTest {
  id: number;
  testName: string;
  patientName: string;
  date: string;
  time: string;
  location: 'home' | 'lab';
  testType: 'blood' | 'urine' | 'imaging' | 'cardiac' | 'other';
}

type TestStatus = 'completed' | 'pending' | 'scheduled' | 'sample_collected';
type TimeFrame = 'week' | 'month' | 'quarter' | 'year';

const Dashboard: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<TimeFrame>('week');

  // Medical test data - replace with your actual API data
  const dashboardStats: DashboardStats = {
    totalTests: 2847,
    completedTests: 2156,
    pendingTests: 89,
    scheduledTests: 602,
    averageReportTime: 4.2,
    homeCollection: 1245,
    totalPatients: 1890,
    activePatients: 456
  };

  const recentTests: MedicalTest[] = [
    { id: 1, name: "Complete Blood Count (CBC)", date: "2024-08-25", patientName: "John Doe", status: "completed", testType: "blood", reportReady: true },
    { id: 2, name: "Lipid Profile", date: "2024-08-24", patientName: "Sarah Ahmed", status: "sample_collected", testType: "blood" },
    { id: 3, name: "Chest X-Ray", date: "2024-08-26", patientName: "Michael Chen", status: "scheduled", testType: "imaging" },
    { id: 4, name: "Urine Analysis", date: "2024-08-23", patientName: "Fatima Ali", status: "completed", testType: "urine", reportReady: true },
    { id: 5, name: "ECG", date: "2024-08-27", patientName: "Ahmed Hassan", status: "pending", testType: "cardiac" }
  ];

  const upcomingTests: UpcomingTest[] = [
    { id: 1, testName: "Diabetes Panel", patientName: "Aisha Mohamed", date: "2024-08-28", time: "10:00 AM", location: "home", testType: "blood" },
    { id: 2, testName: "Thyroid Function Test", patientName: "Omar Saleh", date: "2024-08-29", time: "2:00 PM", location: "lab", testType: "blood" },
    { id: 3, testName: "Ultrasound Scan", patientName: "Maryam Ibrahim", date: "2024-08-30", time: "11:30 AM", location: "lab", testType: "imaging" }
  ];

  const getStatusColor = (status: TestStatus): string => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50';
      case 'sample_collected': return 'text-blue-600 bg-blue-50';
      case 'pending': return 'text-yellow-600 bg-yellow-50';
      case 'scheduled': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: TestStatus): React.ReactElement => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'sample_collected': return <TestTube className="h-4 w-4" />;
      case 'pending': return <AlertCircle className="h-4 w-4" />;
      case 'scheduled': return <Clock className="h-4 w-4" />;
      default: return <XCircle className="h-4 w-4" />;
    }
  };

  const getTestTypeIcon = (testType: string): React.ReactElement => {
    switch (testType) {
      case 'blood': return <TestTube className="h-4 w-4 text-red-500" />;
      case 'urine': return <Activity className="h-4 w-4 text-yellow-500" />;
      case 'imaging': return <Microscope className="h-4 w-4 text-blue-500" />;
      case 'cardiac': return <HeartPulse className="h-4 w-4 text-pink-500" />;
      default: return <Stethoscope className="h-4 w-4 text-gray-500" />;
    }
  };

  const handleTimeframeChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    setSelectedTimeframe(e.target.value as TimeFrame);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50/30">
      {/* Add space from navbar */}
      <div className="h-16 sm:h-20"></div>
      
      <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg">
                    <TestTube className="h-6 w-6 text-white" />
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Medical Test Dashboard</h1>
                </div>
                <p className="text-gray-600 text-sm sm:text-base">Monitor and manage all medical tests and patient reports</p>
                <div className="flex items-center space-x-1 mt-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-500">Call2Lab - Prioritize Your Health</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                <select 
                  value={selectedTimeframe}
                  onChange={handleTimeframeChange}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white text-sm"
                >
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="quarter">This Quarter</option>
                  <option value="year">This Year</option>
                </select>
                <button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm font-semibold flex items-center justify-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Schedule Test</span>
                </button>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
            <div className="bg-white/70 backdrop-blur-sm p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Total Tests</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1">{dashboardStats.totalTests.toLocaleString()}</p>
                  <p className="text-xs text-green-600 font-medium mt-1">+15% this month</p>
                </div>
                <div className="bg-blue-50 p-2 sm:p-3 rounded-lg">
                  <TestTube className="h-4 w-4 sm:h-6 sm:w-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Report Time</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1">{dashboardStats.averageReportTime}h</p>
                  <p className="text-xs text-green-600 font-medium mt-1">-0.8h faster</p>
                </div>
                <div className="bg-green-50 p-2 sm:p-3 rounded-lg">
                  <Clock className="h-4 w-4 sm:h-6 sm:w-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Home Collection</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1">{dashboardStats.homeCollection}</p>
                  <p className="text-xs text-blue-600 font-medium mt-1">44% of total</p>
                </div>
                <div className="bg-purple-50 p-2 sm:p-3 rounded-lg">
                  <MapPin className="h-4 w-4 sm:h-6 sm:w-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Active Patients</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1">{dashboardStats.activePatients}</p>
                  <p className="text-xs text-emerald-600 font-medium mt-1">{dashboardStats.totalPatients} total</p>
                </div>
                <div className="bg-emerald-50 p-2 sm:p-3 rounded-lg">
                  <Users className="h-4 w-4 sm:h-6 sm:w-6 text-emerald-600" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Recent Tests */}
            <div className="lg:col-span-2">
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100">
                <div className="p-4 sm:p-6 border-b border-gray-100">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Recent Medical Tests</h2>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-50">
                        <Filter className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-50">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="space-y-3 sm:space-y-4">
                    {recentTests.map((test: MedicalTest) => (
                      <div key={test.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 bg-gray-50/50 rounded-lg hover:bg-gray-100/50 transition-colors gap-3">
                        <div className="flex items-center space-x-3 sm:space-x-4 min-w-0 flex-1">
                          <div className={`flex items-center justify-center p-2 rounded-lg ${getStatusColor(test.status)}`}>
                            {getStatusIcon(test.status)}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-medium text-gray-900 text-sm sm:text-base truncate">{test.name}</h3>
                              {getTestTypeIcon(test.testType)}
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-gray-600">
                              <span>{test.patientName}</span>
                              <span className="hidden sm:inline">•</span>
                              <span>{test.date}</span>
                              {test.reportReady && (
                                <>
                                  <span className="hidden sm:inline">•</span>
                                  <span className="text-green-600 font-medium">Report Ready</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end sm:flex-col sm:items-end space-y-0 sm:space-y-1">
                          <p className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(test.status)}`}>
                            {test.status.replace('_', ' ')}
                          </p>
                          {test.reportReady && (
                            <button className="text-xs text-emerald-600 hover:text-emerald-700 font-medium">
                              View Report
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Upcoming Tests */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100">
                <div className="p-4 sm:p-6 border-b border-gray-100">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Upcoming Tests</h2>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="space-y-4">
                    {upcomingTests.map((test: UpcomingTest) => (
                      <div key={test.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-all duration-200">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-medium text-gray-900 text-sm flex-1 pr-2">{test.testName}</h3>
                          {getTestTypeIcon(test.testType)}
                        </div>
                        <p className="text-sm text-gray-700 mb-3">{test.patientName}</p>
                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-gray-600">
                            <Calendar className="h-4 w-4 mr-2" />
                            <span>{test.date}</span>
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <Clock className="h-4 w-4 mr-2" />
                            <span>{test.time}</span>
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            {test.location === 'home' ? (
                              <>
                                <MapPin className="h-4 w-4 mr-2 text-emerald-500" />
                                <span className="text-emerald-600 font-medium">Home Collection</span>
                              </>
                            ) : (
                              <>
                                <TestTube className="h-4 w-4 mr-2 text-blue-500" />
                                <span className="text-blue-600 font-medium">Lab Visit</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100">
                <div className="p-4 sm:p-6 border-b border-gray-100">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Quick Actions</h2>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="space-y-3">
                    <button className="w-full flex items-center space-x-3 p-3 text-left text-gray-700 hover:bg-emerald-50 rounded-lg transition-colors group">
                      <Plus className="h-5 w-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                      <span className="font-medium">Schedule New Test</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 text-left text-gray-700 hover:bg-blue-50 rounded-lg transition-colors group">
                      <BarChart3 className="h-5 w-5 text-blue-600 group-hover:scale-110 transition-transform" />
                      <span className="font-medium">View Analytics</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 text-left text-gray-700 hover:bg-purple-50 rounded-lg transition-colors group">
                      <Users className="h-5 w-5 text-purple-600 group-hover:scale-110 transition-transform" />
                      <span className="font-medium">Manage Patients</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg transition-colors group">
                      <Download className="h-5 w-5 text-gray-600 group-hover:scale-110 transition-transform" />
                      <span className="font-medium">Export Reports</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-xl shadow-lg">
                <div className="p-4 sm:p-6">
                  <h3 className="font-semibold mb-3 flex items-center">
                    <Phone className="h-4 w-4 mr-2" />
                    Need Help?
                  </h3>
                  <p className="text-sm text-emerald-100 mb-3">Contact our support team for assistance</p>
                  <a 
                    href="tel:01121487337"
                    className="inline-flex items-center space-x-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
                  >
                    <Phone className="h-4 w-4" />
                    <span>011 2148 737</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;