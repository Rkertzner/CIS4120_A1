import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronDown, Heart, AlertTriangle } from 'lucide-react';
import { mockCourses } from '../data/mockCourses';
import { useCourses } from './CourseContext';

export function SearchScreen() {
  const navigate = useNavigate();
  const { toggleSaved, isSaved } = useCourses();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTerm, setSelectedTerm] = useState('Spring 2026');
  const [showFilters, setShowFilters] = useState(false);
  const [permissionRequired, setPermissionRequired] = useState(false);
  const [capacityFilter, setCapacityFilter] = useState<'all' | 'open' | 'waitlist' | 'full'>('all');

  const filteredCourses = mockCourses.filter(course => {
    const matchesSearch = searchTerm === '' || 
      course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPermission = !permissionRequired || course.requiresPermission;
    const matchesCapacity = capacityFilter === 'all' || course.capacity.status === capacityFilter;

    return matchesSearch && matchesPermission && matchesCapacity;
  });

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
        <h1 className="text-xl">Search Classes</h1>
      </div>

      {/* Search and Filters */}
      <div className="p-4 space-y-3 border-b border-gray-200">
        {/* Term Selector */}
        <div className="relative">
          <select
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-300 rounded appearance-none pr-10"
          >
            <option>Spring 2026</option>
            <option>Fall 2025</option>
            <option>Summer 2025</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
        </div>

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search by course, title, or instructor"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded"
        />

        {/* Enhanced Filters Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full px-4 py-3 bg-[#01256E] text-white rounded flex items-center justify-between"
        >
          <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
          <ChevronDown className={`w-5 h-5 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
        </button>

        {/* Enhanced Filters */}
        {showFilters && (
          <div className="space-y-3 pt-2">
            {/* Permission Required Filter */}
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={permissionRequired}
                onChange={(e) => setPermissionRequired(e.target.checked)}
                className="w-4 h-4 accent-[#990000]"
              />
              <span>Requires Instructor Permission</span>
            </label>

            {/* Capacity Filter */}
            <div>
              <label className="block text-sm mb-2">Course Availability</label>
              <div className="flex gap-2 flex-wrap">
                {(['all', 'open', 'waitlist', 'full'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setCapacityFilter(status)}
                    className={`px-3 py-1.5 rounded text-sm capitalize ${
                      capacityFilter === status
                        ? 'bg-[#01256E] text-white'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="px-4 py-3 bg-gray-100 border-b border-gray-200">
        <p className="text-sm text-gray-700">Found {filteredCourses.length} courses</p>
      </div>

      {/* Course List */}
      <div className="divide-y divide-gray-200">
        {filteredCourses.map((course) => {
          const saved = isSaved(course.id);
          return (
            <div
              key={course.id}
              className="p-4 hover:bg-gray-50 cursor-pointer"
              onClick={() => navigate(`/course/${course.id}`)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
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

                {/* Save Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSaved(course);
                  }}
                  className="flex-shrink-0 p-2"
                >
                  <Heart
                    className={`w-6 h-6 ${saved ? 'fill-[#990000] text-[#990000]' : 'text-gray-400'}`}
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          <p>No courses found matching your criteria.</p>
          <p className="text-sm mt-2">Try adjusting your filters or search term.</p>
        </div>
      )}
    </div>
  );
}
