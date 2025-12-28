// Auth Controller - Handles authentication related endpoints

const login = (req, res) => {
  res.json({
    refresh:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc2MzQwNjgyMSwiaWF0IjoxNzYzMzYzNjIxLCJqdGkiOiJmNTFlNTFkMWQzNzE0YmNlYjMxOTAxZjhmNmVhNjMzNyIsInVzZXJfaWQiOjExLCJ1c2VybmFtZSI6ImFkaXR5YS5nYXVyYXZAa25pd2VhbHRoIiwicm9sZSI6IlRSQURFUiJ9.UXoES3TBerwxscPumEeFAztvg_MWdCwmQUcx4yKlTXQ",
    access:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYzNDA2ODIxLCJpYXQiOjE3NjMzNjM2MjEsImp0aSI6ImQ3NzEzYWMwMWVlZjQ1MDViODFlZGNhYmQyN2JiNjBhIiwidXNlcl9pZCI6MTEsInVzZXJuYW1lIjoiYWRpdHlhLmdhdXJhdkBrbml3ZWFsdGgiLCJyb2xlIjoiVFJBREVSIn0.00wcbzGp8oAbSvsjCyV61BLM9jqXrKWfwvjU0kSfgIs",
  });
};

const refreshToken = (req, res) => {
  res.json({
    refresh:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc2MzQwNjgyMSwiaWF0IjoxNzYzMzYzNjIxLCJqdGkiOiJmNTFlNTFkMWQzNzE0YmNlYjMxOTAxZjhmNmVhNjMzNyIsInVzZXJfaWQiOjExLCJ1c2VybmFtZSI6ImFkaXR5YS5nYXVyYXZAa25pd2VhbHRoIiwicm9sZSI6IlRSQURFUiJ9.UXoES3TBerwxscPumEeFAztvg_MWdCwmQUcx4yKlTXQ",
    access:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYzNDA2ODIxLCJpYXQiOjE3NjMzNjM2MjEsImp0aSI6ImQ3NzEzYWMwMWVlZjQ1MDViODFlZGNhYmQyN2JiNjBhIiwidXNlcl9pZCI6MTEsInVzZXJuYW1lIjoiYWRpdHlhLmdhdXJhdkBrbml3ZWFsdGgiLCJyb2xlIjoiVFJBREVSIn0.00wcbzGp8oAbSvsjCyV61BLM9jqXrKWfwvjU0kSfgIs",
  });
};

const logout = (req, res) => {
  res.json({
    message: "Logged out successfully",
  });
};

module.exports = {
  login,
  refreshToken,
  logout,
};

