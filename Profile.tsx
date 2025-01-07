import React from 'react';
import type { Course } from '../types';

interface ProfileProps {
  enrollments: {
    course: Course;
    enrollmentDate: string;
    status: 'active' | 'completed';
  }[];
  userDetails: {
    name: string;
    email: string;
    phone: string;
  };
  onClose: () => void;
  onAccessCourse: (course: Course) => void;
}

export function Profile({ enrollments, userDetails, onClose, onAccessCourse }: ProfileProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">My Profile</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>
        
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="font-medium">{userDetails.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium">{userDetails.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium">{userDetails.phone}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Enrolled Courses</h3>
          <div className="space-y-4">
            {enrollments.map((enrollment, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium">{enrollment.course.title}</h4>
                    <p className="text-sm text-gray-500">
                      Enrolled on: {enrollment.enrollmentDate}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      enrollment.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {enrollment.status}
                    </span>
                    <button
                      onClick={() => onAccessCourse(enrollment.course)}
                      className="px-4 py-1 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700"
                    >
                      Access Course
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}