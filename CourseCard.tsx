import React from 'react';
import { Clock, Users, Star } from 'lucide-react';
import type { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onEnroll: (course: Course) => void;
}

export function CourseCard({ course, onEnroll }: CourseCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img 
        src={course.thumbnail} 
        alt={course.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{course.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
        
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <Clock className="h-4 w-4 mr-1" />
          <span className="mr-4">{course.duration}</span>
          <Users className="h-4 w-4 mr-1" />
          <span className="mr-4">{course.enrolled} students</span>
          <Star className="h-4 w-4 mr-1 text-yellow-400" />
          <span>{course.rating}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">By {course.instructor}</span>
          <button 
            onClick={() => onEnroll(course)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
}