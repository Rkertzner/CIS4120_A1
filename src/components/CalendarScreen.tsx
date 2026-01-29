import { useCourses } from './CourseContext';
import { CheckCircle2, Clock } from 'lucide-react';

interface TimeSlot {
  hour: number;
  label: string;
}

interface DayColumn {
  day: string;
  abbr: string;
}

const timeSlots: TimeSlot[] = [
  { hour: 8, label: '8am' },
  { hour: 9, label: '9am' },
  { hour: 10, label: '10am' },
  { hour: 11, label: '11am' },
  { hour: 12, label: 'noon' },
  { hour: 13, label: '1pm' },
  { hour: 14, label: '2pm' },
  { hour: 15, label: '3pm' },
  { hour: 16, label: '4pm' },
  { hour: 17, label: '5pm' },
  { hour: 18, label: '6pm' },
  { hour: 19, label: '7pm' },
  { hour: 20, label: '8pm' },
];

const days: DayColumn[] = [
  { day: 'Monday', abbr: 'Mon' },
  { day: 'Tuesday', abbr: 'Tue' },
  { day: 'Wednesday', abbr: 'Wed' },
  { day: 'Thursday', abbr: 'Thu' },
  { day: 'Friday', abbr: 'Fri' },
];

interface ParsedTime {
  days: string[];
  startHour: number;
  startMinute: number;
  endHour: number;
  endMinute: number;
}

function parseTime(meetingTime: string): ParsedTime | null {
  // Parse formats like "TR 1:45-3:14p", "MW 3:30-4:59p", "W 5:15-8:14p"
  const match = meetingTime.match(/([MTWRF]+)\s+(\d+):(\d+)-(\d+):(\d+)([ap]?)/);
  if (!match) return null;

  const [, dayStr, startH, startM, endH, endM, period] = match;
  
  const dayMap: { [key: string]: string } = {
    'M': 'Mon',
    'T': 'Tue',
    'W': 'Wed',
    'R': 'Thu',
    'F': 'Fri'
  };
  
  const parsedDays = dayStr.split('').map(d => dayMap[d]).filter(Boolean);
  
  let startHour = parseInt(startH);
  let endHour = parseInt(endH);
  
  // Handle PM times
  if (period === 'p' && endHour < 12) {
    endHour += 12;
  }
  if (period === 'p' && startHour < 12 && startHour < endHour - 12) {
    startHour += 12;
  }
  
  return {
    days: parsedDays,
    startHour,
    startMinute: parseInt(startM),
    endHour,
    endMinute: parseInt(endM)
  };
}

function getBlockPosition(time: ParsedTime) {
  const startPos = time.startHour - 8 + time.startMinute / 60;
  const endPos = time.endHour - 8 + time.endMinute / 60;
  const duration = endPos - startPos;
  
  return {
    top: `${startPos * 4}rem`,
    height: `${duration * 4}rem`
  };
}

export function CalendarScreen() {
  const { cartCourses } = useCourses();

  // Organize courses by day
  const coursesByDay: { [key: string]: Array<{ course: any; time: ParsedTime }> } = {};
  
  cartCourses.forEach(course => {
    const parsedTime = parseTime(course.meetingTime);
    if (parsedTime) {
      parsedTime.days.forEach(day => {
        if (!coursesByDay[day]) {
          coursesByDay[day] = [];
        }
        coursesByDay[day].push({ course, time: parsedTime });
      });
    }
  });

  return (
    <div className="bg-white min-h-full">
      {/* Red Header */}
      <div className="bg-[#990000] text-white px-4 py-4">
        <h1 className="text-xl">Calendar</h1>
      </div>

      {/* Legend */}
      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <div className="flex gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-200 border-l-4 border-green-600 rounded"></div>
            <span>In Cart</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-200 border-l-4 border-blue-600 rounded"></div>
            <span>Registered</span>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          {/* Day Headers */}
          <div className="grid grid-cols-[60px_repeat(5,1fr)] border-b border-gray-300 bg-gray-50 sticky top-0">
            <div className="p-2"></div>
            {days.map(day => (
              <div key={day.abbr} className="p-2 text-center text-sm font-medium border-l border-gray-300">
                {day.abbr}
              </div>
            ))}
          </div>

          {/* Time Grid */}
          <div className="relative">
            {timeSlots.map((slot, idx) => (
              <div key={slot.hour} className="grid grid-cols-[60px_repeat(5,1fr)] border-b border-gray-200">
                <div className="p-2 text-xs text-gray-600 text-right pr-2">
                  {slot.label}
                </div>
                {days.map(day => (
                  <div key={day.abbr} className="border-l border-gray-200 h-16"></div>
                ))}
              </div>
            ))}

            {/* Course Blocks */}
            {days.map((day, dayIdx) => {
              const dayCourses = coursesByDay[day.abbr] || [];
              return dayCourses.map(({ course, time }) => {
                const position = getBlockPosition(time);
                return (
                  <div
                    key={`${course.id}-${day.abbr}`}
                    className="absolute bg-green-200 border-l-4 border-green-600 rounded shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                    style={{
                      ...position,
                      left: `${60 + dayIdx * (100 / 5)}%`,
                      width: `${100 / 5}%`,
                      paddingLeft: '0.25rem',
                      paddingRight: '0.25rem',
                      paddingTop: '0.25rem',
                      paddingBottom: '0.25rem'
                    }}
                  >
                    <div className="flex items-start gap-1">
                      <CheckCircle2 className="w-3 h-3 text-green-700 flex-shrink-0 mt-0.5" />
                      <div className="text-xs leading-tight overflow-hidden">
                        <div className="font-medium text-green-900 truncate">
                          {course.code}
                        </div>
                        <div className="text-green-800 truncate">
                          {course.title}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              });
            })}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {cartCourses.length === 0 && (
        <div className="p-8 text-center">
          <Clock className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-600 mb-2">No courses in cart</p>
          <p className="text-sm text-gray-500">
            Add courses to your cart to see them on your schedule
          </p>
        </div>
      )}

      {/* Summary */}
      {cartCourses.length > 0 && (
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <p className="text-sm mb-2">
            <strong>Total Credits:</strong> {cartCourses.reduce((sum, c) => sum + c.credits, 0).toFixed(1)} CU
          </p>
          <div className="space-y-1">
            {cartCourses.map(course => (
              <div key={course.id} className="text-sm text-gray-700 flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-green-600" />
                <span>{course.code} - {course.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
