// response-codes.ts
export const ResponseCodes = {
  'AUTH.OTP_SENT': { status: 1001, description: 'OTP sent successfully' },
  'AUTH.LOGIN_SUCCESSFULL': { status: 1002, description: 'Authentication successfully' },
  'AUTH.INVALID_PASSWORD': { status: 1003, description: 'Invalid Password' },
  'AUTH.PASSWORD_REQUIRED': { status: 1004, description: 'Password Required' },
  'AUTH.CACHING_FOUND': { status: 1005, description: 'API Caching found' },
  'AUTH.CACHING_NOT_FOUND': { status: 1006, description: 'Caching not found' },
  'AUTH.INVALID_OTP': { status: 1007, description: 'Invalid OTP' },
  'AUTH.APP_SETTING_FOUND': { status: 1008, description: 'App Setting fetched.' },
  'AUTH.CITIES_FOUND': { status: 1009, description: 'Cities fetched.' },
  'AUTH.STATES_FOUND': { status: 1010, description: 'States fetched.' },
  'AUTH.VERIFIED': { status: 1011, description: 'OTP verified successfully' },
  'AUTH.APP_SETTING_NOT_FOUND': { status: 1013, description: 'App Setting not found.' },


  'USER.NOT_FOUND': { status: 2001, description: 'User not found' },
  'USER.CREATED': { status: 2002, description: 'User created successfully' },
  'USER.ALREADY_REGISTERED': { status: 2003, description: 'User Already Registered' },
  'USER.PROFILE': { status: 2004, description: 'User Profile' },
  'USER.SIGNUP_FORM': { status: 2005, description: 'Sign up form details'},


  'COURSE.COURSE_LIST': { status: 3001, description: 'Courses List' },
  'COURSE.COURSE_DETAILS': { status: 3001, description: 'Courses Details' },
  'COURSE.CACHED_COURSE_DETAILS': { status: 3002, description: 'Cached Courses Details'}, 
  'COURSE.REVIEW_LIST': { status: 3003, description: 'Course Reviews List' },
  'COURSE.REVIEW_SAVED': { status: 3004, description: 'Course Review Saved' },
  'COURSE.CONTENT': { status: 3005, description: 'Course Content' },
  'COURSE.0_CLASSES': { status: 3006, description: 'Upcoming Classes' },
  'COURSE.1_CLASSES': { status: 3007, description: 'Live Classes' },
  'COURSE.2_CLASSES': { status: 3008, description: 'Complete Classes' },
  'COURSE.COMBO_COURSE_LIST': { status: 3009, description: 'Course Combo List' },
  'COURSE.COMPOFF_COURSE_LIST': { status: 3010, description: 'Course Compoff List' },
  'COURSE.MY_COURSES': { status: 3011, description: 'My Courses' },
  'COURSE.MY_ORDERS': { status: 3012, description: 'My Orders' },


  'HOME.PAGE_DATA': { status: 4001, description: 'Home Page Layout and data' },
  'HOME.CACHED_PAGE_DATA': { status: 4002, description: 'Home Page Layout and data from cache' },
  'NOT_FOUND': { status: 404, description: 'Data not found' },
  'DEFAULT': { status: 5000, description: 'Default Message' },
  'HEALTHY': { status: 6000, description: 'API Server Running properly and healthy.' },
};