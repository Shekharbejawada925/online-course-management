import React from 'react';
import { Trophy, Target, Clock } from 'lucide-react';

interface CourseProgressProps {
  course: {
    title: string;
    duration: string;
    videos: { completed: boolean }[];
  };
  enrollmentDate: string;
}

export function CourseProgress({ course, enrollmentDate }: CourseProgressProps) {
  const completedVideos = course.videos.filter(v => v.completed).length;
  const totalVideos = course.videos.length;
  const progress = Math.round((completedVideos / totalVideos) * 100);
  
  // Calculate remaining days
  const enrollDate = new Date(enrollmentDate);
  const endDate = new Date(enrollDate);
  endDate.setDate(endDate.getDate() + parseInt(course.duration) * 7); // Convert weeks to days
  const remainingDays = Math.ceil((endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  const targets = [
    { target: "Complete first module", deadline: "3 days" },
    { target: "Take module quiz", deadline: "1 week" },
    { target: "Complete project", deadline: "2 weeks" },
    { target: "Final assessment", deadline: "End of course" }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4 mb-4">
      <h3 className="text-lg font-semibold mb-4">{course.title} - Progress</h3>
      
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Course Progress</span>
          <span className="text-sm font-medium">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-indigo-600 h-2 rounded-full" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center space-x-4 mb-4 text-sm">
        <div className="flex items-center">
          <Trophy className="h-4 w-4 text-yellow-500 mr-1" />
          <span>{completedVideos}/{totalVideos} lessons</span>
        </div>
        <div className="flex items-center">
          <Clock className="h-4 w-4 text-blue-500 mr-1" />
          <span>{remainingDays} days remaining</span>
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="flex items-center mb-3">
          <Target className="h-4 w-4 text-indigo-500 mr-2" />
          <span className="font-medium">Upcoming Targets</span>
        </div>
        <ul className="space-y-2">
          {targets.map((target, index) => (
            <li key={index} className="flex justify-between text-sm">
              <span>{target.target}</span>
              <span className="text-gray-500">{target.deadline}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}