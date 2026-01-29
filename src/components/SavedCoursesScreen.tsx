import { useNavigate } from 'react-router';
import { Heart, AlertTriangle, ShoppingCart } from 'lucide-react';
import { useCourses } from './CourseContext';

export function SavedCoursesScreen() {
  const navigate = useNavigate();
  const { savedCourses, toggleSaved, addToCart, isInCart } = useCourses();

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
      <div className="bg-[#990000] text-white px-4 py-4">
        <h1 className="text-xl">Saved Courses</h1>
      </div>

      {/* Info Banner */}
      <div className="p-4 bg-blue-50 border-b border-blue-200">
        <p className="text-sm text-blue-900">
          <strong>Note:</strong> Saved courses are for planning only. To register, add courses to your cart.
        </p>
      </div>

      {/* Course List */}
      {savedCourses.length === 0 ? (
        <div className="p-8 text-center">
          <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-600 mb-2">No saved courses yet</p>
          <p className="text-sm text-gray-500">
            Tap the heart icon on any course to save it for later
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
          {savedCourses.map((course) => {
            const inCart = isInCart(course.id);
            return (
              <div key={course.id} className="p-4">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div 
                    className="flex-1 cursor-pointer"
                    onClick={() => navigate(`/course/${course.id}`)}
                  >
                    {/* Course Code and Title */}
                    <div className="flex items-start gap-2 mb-1">
                      <h3 className="font-medium text-[#01256E]">{course.code}</h3>
                      {course.requiresPermission && (
                        <AlertTriangle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                      )}
                    </div>
                    <p className="text-sm mb-2">{course.title}</p>

                    {/* Meeting Info */}
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>{course.section} • {course.meetingTime}</p>
                      <p>{course.instructor}</p>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2 mt-2">
                      {/* Capacity Badge */}
                      <span className={`px-2 py-0.5 rounded text-xs ${getCapacityBadgeColor(course.capacity.status)}`}>
                        {course.capacity.status === 'open' 
                          ? `${course.capacity.max - course.capacity.current} spots`
                          : course.capacity.status}
                      </span>

                      {/* Review Badges */}
                      {course.review && (
                        <>
                          <span className="px-2 py-0.5 rounded text-xs bg-blue-100 text-blue-800">
                            Difficulty: {course.review.difficulty.toFixed(1)}
                          </span>
                          <span className="px-2 py-0.5 rounded text-xs bg-purple-100 text-purple-800">
                            {course.review.workload.toFixed(1)} hrs/wk
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => toggleSaved(course)}
                    className="flex-shrink-0 p-2"
                  >
                    <Heart className="w-6 h-6 fill-[#990000] text-[#990000]" />
                  </button>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      addToCart(course);
                    }}
                    disabled={inCart}
                    className={`flex-1 py-2 rounded text-sm font-medium flex items-center justify-center gap-2 ${
                      inCart
                        ? 'bg-gray-200 text-gray-600 cursor-not-allowed'
                        : 'bg-[#01256E] text-white'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {inCart ? 'In Cart' : 'Add to Cart'}
                  </button>
                  <button
                    onClick={() => navigate(`/course/${course.id}`)}
                    className="px-4 py-2 rounded text-sm font-medium border border-gray-300 text-gray-700"
                  >
                    Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Summary */}
      {savedCourses.length > 0 && (
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <p className="text-sm text-gray-700">
            <strong>{savedCourses.length}</strong> {savedCourses.length === 1 ? 'course' : 'courses'} saved
          </p>
        </div>
      )}
    </div>
  );
}
