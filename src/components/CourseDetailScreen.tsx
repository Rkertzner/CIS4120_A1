import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Heart, Mail, AlertTriangle, TrendingUp, Clock, Star } from 'lucide-react';
import { mockCourses } from '../data/mockCourses';
import { useCourses } from './CourseContext';

export function CourseDetailScreen() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { toggleSaved, isSaved, addToCart, isInCart } = useCourses();

  const course = mockCourses.find(c => c.id === courseId);

  if (!course) {
    return (
      <div className="p-4">
        <button onClick={() => navigate('/')} className="text-[#01256E] flex items-center gap-2">
          <ArrowLeft className="w-5 h-5" />
          Back to Search
        </button>
        <p className="mt-4">Course not found.</p>
      </div>
    );
  }

  const saved = isSaved(course.id);
  const inCart = isInCart(course.id);

  const getCapacityColor = (status: string) => {
    switch (status) {
      case 'open': return 'text-green-700';
      case 'waitlist': return 'text-yellow-700';
      case 'full': return 'text-red-700';
      default: return 'text-gray-700';
    }
  };

  const getCapacityText = (status: string, current: number, max: number) => {
    switch (status) {
      case 'open': return `${max - current} spots available (${current}/${max} enrolled)`;
      case 'waitlist': return `Waitlist available (${current}/${max} enrolled)`;
      case 'full': return `Course full (${current}/${max} enrolled)`;
      default: return `${current}/${max} enrolled`;
    }
  };

  return (
    <div className="bg-white min-h-full">
      {/* Red Header */}
      <div className="bg-[#990000] text-white px-4 py-4 flex items-center gap-3">
        <button onClick={() => navigate('/')} className="p-1">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg">Course Details</h1>
      </div>

      {/* Course Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="font-medium text-[#01256E]">{course.code}</h2>
              <span className="text-gray-500">• {course.section}</span>
              {course.requiresPermission && (
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
              )}
            </div>
            <h3 className="text-lg mb-2">{course.title}</h3>
          </div>
          <button
            onClick={() => toggleSaved(course)}
            className="flex-shrink-0 p-2"
          >
            <Heart
              className={`w-7 h-7 ${saved ? 'fill-[#990000] text-[#990000]' : 'text-gray-400'}`}
            />
          </button>
        </div>

        {/* Meeting Time */}
        <div className="space-y-2 text-sm">
          <p><span className="font-medium">Meeting:</span> {course.meetingTime}</p>
          <p><span className="font-medium">Instructor:</span> {course.instructor}</p>
          <p><span className="font-medium">Credits:</span> {course.credits}.0 CU</p>
        </div>
      </div>

      {/* Enrollment Status */}
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-start gap-2">
          <div className={`w-3 h-3 rounded-full mt-1 ${
            course.capacity.status === 'open' ? 'bg-green-500' :
            course.capacity.status === 'waitlist' ? 'bg-yellow-500' :
            'bg-red-500'
          }`}></div>
          <div>
            <p className={`font-medium ${getCapacityColor(course.capacity.status)}`}>
              {getCapacityText(course.capacity.status, course.capacity.current, course.capacity.max)}
            </p>
            {course.requiresPermission && (
              <p className="text-sm text-yellow-800 mt-1 flex items-center gap-1">
                <AlertTriangle className="w-4 h-4" />
                Instructor permission required to enroll
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Penn Course Review Section */}
      {course.review && (
        <div className="p-4 border-b border-gray-200">
          <h4 className="font-medium mb-3 text-[#01256E]">Penn Course Review</h4>
          <div className="space-y-3">
            {/* Overall Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 flex-1">
                <Star className="w-5 h-5 text-yellow-600" />
                <span className="text-sm">Overall Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-yellow-600"
                    style={{ width: `${(course.review.rating / 5) * 100}%` }}
                  ></div>
                </div>
                <span className="font-medium w-8 text-right">{course.review.rating.toFixed(1)}</span>
              </div>
            </div>

            {/* Difficulty */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 flex-1">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Difficulty</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600"
                    style={{ width: `${(course.review.difficulty / 5) * 100}%` }}
                  ></div>
                </div>
                <span className="font-medium w-8 text-right">{course.review.difficulty.toFixed(1)}</span>
              </div>
            </div>

            {/* Workload */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 flex-1">
                <Clock className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Avg. Weekly Hours</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-600"
                    style={{ width: `${Math.min((course.review.workload / 20) * 100, 100)}%` }}
                  ></div>
                </div>
                <span className="font-medium w-8 text-right">{course.review.workload.toFixed(1)}</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-3">Data from Penn Course Review</p>
        </div>
      )}

      {/* Instructor Contact */}
      <div className="p-4 border-b border-gray-200">
        <h4 className="font-medium mb-2 text-[#01256E]">Instructor Contact</h4>
        <a 
          href={`mailto:${course.email}`}
          className="flex items-center gap-2 text-sm text-blue-600"
        >
          <Mail className="w-4 h-4" />
          {course.email}
        </a>
      </div>

      {/* Course Description */}
      <div className="p-4 border-b border-gray-200">
        <h4 className="font-medium mb-2 text-[#01256E]">Description</h4>
        <p className="text-sm text-gray-700 leading-relaxed">{course.description}</p>
      </div>

      {/* Action Buttons */}
      <div className="p-4 space-y-3">
        <button
          onClick={() => {
            addToCart(course);
            // Show feedback or navigate
          }}
          disabled={inCart}
          className={`w-full py-3 rounded font-medium ${
            inCart
              ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
              : 'bg-[#01256E] text-white'
          }`}
        >
          {inCart ? 'Added to Cart' : 'Add to Cart'}
        </button>

        <button
          onClick={() => toggleSaved(course)}
          className={`w-full py-3 rounded font-medium border-2 ${
            saved
              ? 'border-[#990000] text-[#990000]'
              : 'border-gray-300 text-gray-700'
          }`}
        >
          {saved ? 'Saved ♥' : 'Save for Later'}
        </button>
      </div>
    </div>
  );
}
