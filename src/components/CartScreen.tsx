import { useNavigate } from 'react-router';
import { ShoppingCart, AlertTriangle, X } from 'lucide-react';
import { useCourses } from './CourseContext';

export function CartScreen() {
  const navigate = useNavigate();
  const { cartCourses, removeFromCart } = useCourses();

  const totalCredits = cartCourses.reduce((sum, course) => sum + course.credits, 0);

  const getCapacityBadgeColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-800';
      case 'waitlist': return 'bg-yellow-100 text-yellow-800';
      case 'full': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white min-h-full">
      {/* Red Header */}
      <div className="bg-[#990000] text-white px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl">Cart Contents</h1>
        <button 
          onClick={() => navigate('/calendar')}
          className="text-sm underline"
        >
          View Calendar
        </button>
      </div>

      {/* Cart Info */}
      <div className="p-4 bg-gray-100 border-b border-gray-200">
        <p className="text-sm">Cart: Primary (Spring 2026)</p>
        <p className="text-sm mt-1">
          <strong>Total Credits:</strong> {totalCredits.toFixed(1)}
        </p>
      </div>

      {/* Registration Status */}
      <div className="p-4 bg-blue-50 border-b border-blue-200">
        <p className="text-sm text-blue-900">
          Registration is open. Review your courses and submit when ready.
        </p>
      </div>

      {/* Course List */}
      {cartCourses.length === 0 ? (
        <div className="p-8 text-center">
          <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-600 mb-2">Your cart is empty</p>
          <p className="text-sm text-gray-500">
            Add courses from search results to build your schedule
          </p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 px-6 py-2 bg-[#01256E] text-white rounded"
          >
            Search Courses
          </button>
        </div>
      ) : (
        <div className="divide-y divide-gray-200">
          {cartCourses.map((course) => (
            <div key={course.id} className="p-4">
              {/* Course Header */}
              <div className="flex items-start justify-between gap-3 mb-2">
                <div 
                  className="flex-1 cursor-pointer"
                  onClick={() => navigate(`/course/${course.id}`)}
                >
                  <div className="flex items-start gap-2 mb-1">
                    <h3 className="font-medium text-[#01256E]">{course.code}</h3>
                    {course.requiresPermission && (
                      <AlertTriangle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                    )}
                  </div>
                  <p className="text-sm mb-1">{course.title}</p>
                </div>
                <button
                  onClick={() => removeFromCart(course.id)}
                  className="flex-shrink-0 p-2 text-gray-500 hover:text-red-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Permission Note */}
              {course.requiresPermission && (
                <div className="mb-2 p-2 bg-yellow-50 border border-yellow-200 rounded">
                  <p className="text-xs text-yellow-800">
                    <strong>Permission Request:</strong> Instructor approval required before registration.
                  </p>
                </div>
              )}

              {/* Meeting Info */}
              <div className="space-y-1 text-sm text-gray-600 mb-2">
                <p>{course.section} • {course.meetingTime}</p>
                <p>{course.instructor}</p>
              </div>

              {/* Capacity Badge */}
              <div className="flex flex-wrap gap-2">
                <span className={`px-2 py-0.5 rounded text-xs ${getCapacityBadgeColor(course.capacity.status)}`}>
                  {course.capacity.status === 'open' 
                    ? `${course.capacity.max - course.capacity.current} spots available`
                    : course.capacity.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Submit Button */}
      {cartCourses.length > 0 && (
        <div className="p-4 border-t-4 border-gray-200">
          <button
            className="w-full py-3 bg-[#01256E] text-white rounded font-medium"
            onClick={() => {
              // In real app, would submit registration
              alert('In the real app, this would submit your registration.');
            }}
          >
            SUBMIT SCHEDULE
          </button>
          <p className="text-xs text-gray-500 text-center mt-2">
            {cartCourses.length} {cartCourses.length === 1 ? 'course' : 'courses'} • {totalCredits.toFixed(1)} credits
          </p>
        </div>
      )}
    </div>
  );
}
