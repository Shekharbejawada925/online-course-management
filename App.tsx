import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CourseCard } from './components/CourseCard';
import { EnrollmentForm, type EnrollmentData } from './components/EnrollmentForm';
import { Profile } from './components/Profile';
import { CourseContent } from './components/CourseContent';
import type { Course } from './types';

const SAMPLE_COURSES: Course[] = [
  {
    id: '1',
    title: 'Introduction to Web Development',
    description: 'Learn the fundamentals of web development including HTML, CSS, and JavaScript.',
    instructor: 'Sarah Johnson',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800',
    duration: '8 weeks',
    enrolled: 1234,
    rating: 4.8
  },
  {
    id: '2',
    title: 'Data Science Fundamentals',
    description: 'Master the basics of data science, statistics, and machine learning.',
    instructor: 'Michael Chen',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800',
    duration: '10 weeks',
    enrolled: 856,
    rating: 4.9
  },
  {
    id: '3',
    title: 'Digital Marketing Mastery',
    description: 'Learn modern digital marketing strategies and tools for business growth.',
    instructor: 'Emma Davis',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800',
    duration: '6 weeks',
    enrolled: 2156,
    rating: 4.7
  }
];

const COURSE_CONTENT: Record<string, { videos: { title: string; completed: boolean }[] }> = {
  '1': {
    videos: [
      { title: 'Introduction to HTML', completed: false },
      { title: 'CSS Basics', completed: false },
      { title: 'JavaScript Fundamentals', completed: false },
    ]
  },
  '2': {
    videos: [
      { title: 'Statistics Basics', completed: false },
      { title: 'Data Analysis', completed: false },
      { title: 'Machine Learning Intro', completed: false },
    ]
  },
  '3': {
    videos: [
      { title: 'Digital Marketing Overview', completed: false },
      { title: 'SEO Fundamentals', completed: false },
      { title: 'Social Media Marketing', completed: false },
    ]
  }
};

function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [userDetails, setUserDetails] = useState<EnrollmentData | null>(null);
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [showCourseContent, setShowCourseContent] = useState(false);
  const [enrollments, setEnrollments] = useState<Array<{
    course: Course;
    enrollmentDate: string;
    status: 'active' | 'completed';
  }>>([]);

  const handleEnroll = (course: Course) => {
    setSelectedCourse(course);
  };

  const handleEnrollmentSubmit = (formData: EnrollmentData) => {
    setUserDetails(formData);
    if (selectedCourse) {
      setEnrollments([
        ...enrollments,
        {
          course: selectedCourse,
          enrollmentDate: new Date().toLocaleDateString(),
          status: 'active'
        }
      ]);
    }
    setSelectedCourse(null);
  };

  const handleAccessCourse = (course: Course) => {
    setActiveCourse(course);
    setShowCourseContent(true);
    setShowProfile(false);
    
    if (Notification.permission === "granted") {
      new Notification("Course Reminder", {
        body: `Continue learning ${course.title}! You have ${course.duration} remaining.`,
        icon: course.thumbnail
      });
    }
  };

  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onProfileClick={() => setShowProfile(true)} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Featured Courses</h1>
          <p className="mt-2 text-gray-600">Explore our most popular courses and start learning today</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SAMPLE_COURSES.map(course => (
            <CourseCard 
              key={course.id} 
              course={course} 
              onEnroll={handleEnroll}
            />
          ))}
        </div>
      </main>

      {selectedCourse && (
        <EnrollmentForm
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onSubmit={handleEnrollmentSubmit}
        />
      )}

      {showProfile && userDetails && (
        <Profile
          enrollments={enrollments}
          userDetails={userDetails}
          onClose={() => setShowProfile(false)}
          onAccessCourse={handleAccessCourse}
        />
      )}

      {showCourseContent && activeCourse && COURSE_CONTENT[activeCourse.id] && (
        <CourseContent
          course={{
            ...activeCourse,
            videos: COURSE_CONTENT[activeCourse.id].videos
          }}
          enrollmentDate={enrollments.find(e => e.course.id === activeCourse.id)?.enrollmentDate || ''}
          onClose={() => setShowCourseContent(false)}
        />
      )}
    </div>
  );
}

export default App;