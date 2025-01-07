import React, { useState } from 'react';
import { Play, CheckCircle, FileText } from 'lucide-react';
import { CourseProgress } from './CourseProgress';
import type { Course } from '../types';

interface CourseContentProps {
  course: Course & {
    videos: {
      title: string;
      completed: boolean;
    }[];
  };
  enrollmentDate: string;
  onClose: () => void;
}

export function CourseContent({ course, onClose, enrollmentDate }: CourseContentProps) {
  const [activeVideo, setActiveVideo] = useState(0);
  const [completedVideos, setCompletedVideos] = useState(
    course.videos.map(v => v.completed)
  );

  const handleVideoComplete = (index: number) => {
    const newCompletedVideos = [...completedVideos];
    newCompletedVideos[index] = true;
    setCompletedVideos(newCompletedVideos);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-6xl h-[90vh] flex overflow-hidden">
        <div className="w-80 bg-gray-50 p-4 overflow-y-auto border-r">
          <CourseProgress 
            course={{
              ...course,
              videos: course.videos.map((v, i) => ({ ...v, completed: completedVideos[i] }))
            }} 
            enrollmentDate={enrollmentDate} 
          />
          
          <div className="space-y-2">
            {course.videos.map((video, index) => (
              <button
                key={index}
                onClick={() => setActiveVideo(index)}
                className={`w-full text-left p-3 rounded-lg flex items-center space-x-3 ${
                  activeVideo === index ? 'bg-indigo-50 text-indigo-600' : 'hover:bg-gray-100'
                }`}
              >
                {completedVideos[index] ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <Play className="h-5 w-5" />
                )}
                <span className="text-sm">{video.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">{course.videos[activeVideo].title}</h2>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          <div className="aspect-video bg-gray-900 rounded-lg mb-6 flex items-center justify-center">
            <Play className="h-16 w-16 text-white opacity-50" />
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <FileText className="h-5 w-5 text-gray-500" />
              <span className="text-sm text-gray-600">Course Materials</span>
            </div>
            <button
              onClick={() => handleVideoComplete(activeVideo)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Mark as Completed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}