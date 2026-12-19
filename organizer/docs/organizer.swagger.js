const organizerSwaggerSpec = {
  "openapi": "3.0.3",
  "info": {
    "title": "MeetNex Organizer API",
    "version": "1.0.0",
    "description": "Swagger documentation for the organizer section."
  },
  "servers": [
    {
      "url": "http://localhost:8080",
      "description": "Local dev server"
    }
  ],
  "tags": [
    {
      "name": "Organizer Health"
    },
    {
      "name": "Organizer Auth"
    },
    {
      "name": "Organizer Events"
    },
    {
      "name": "Organizer Community"
    },
    {
      "name": "Organizer Messages"
    },
    {
      "name": "Organizer Payment"
    },
    {
      "name": "Organizer Support"
    },
    {
      "name": "Organizer Profile"
    }
  ],
  "components": {
    "securitySchemes": {
      "bearerAuth": {
        "type": "http",
        "scheme": "bearer",
        "bearerFormat": "JWT"
      }
    },
    "schemas": {
      "GenericResponse": {
        "type": "object",
        "properties": {
          "success": {
            "type": "boolean",
            "example": true
          },
          "message": {
            "type": "string",
            "example": "OK"
          },
          "data": {
            "type": "object",
            "additionalProperties": true
          }
        }
      },
      "DummyObject": {
        "type": "object",
        "additionalProperties": true,
        "example": {
          "dummy": "value"
        }
      }
    }
  },
  "paths": {
    "/api/organizer/auth/signup": {
      "post": {
        "tags": [
          "Organizer Auth"
        ],
        "summary": "Register organizer",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "email": "organizer@meetnex.com",
                "password": "Meetnex@123",
                "confirmPassword": "Meetnex@123"
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/auth/verify-otp": {
      "post": {
        "tags": [
          "Organizer Auth"
        ],
        "summary": "Verify email OTP",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "email": "organizer@meetnex.com",
                "otp": "123456"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/auth/login": {
      "post": {
        "tags": [
          "Organizer Auth"
        ],
        "summary": "Login organizer",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "email": "organizer@meetnex.com",
                "password": "Meetnex@123"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/auth/refresh": {
      "get": {
        "tags": [
          "Organizer Auth"
        ],
        "summary": "Refresh organizer access token (cookie based)",
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/auth/forgot-password": {
      "post": {
        "tags": [
          "Organizer Auth"
        ],
        "summary": "Send forgot password OTP",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "email": "organizer@meetnex.com"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/auth/verify-forgot-otp": {
      "post": {
        "tags": [
          "Organizer Auth"
        ],
        "summary": "Verify forgot password OTP",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "email": "organizer@meetnex.com",
                "otp": "123456"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/auth/reset-password": {
      "post": {
        "tags": [
          "Organizer Auth"
        ],
        "summary": "Reset password using OTP",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "email": "organizer@meetnex.com",
                "otp": "123456",
                "password": "Meetnex@456",
                "confirmPassword": "Meetnex@456"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/home": {
      "get": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Get organizer home events",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/create": {
      "post": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Create event basic info",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "multipart/form-data": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "dummy": "value"
              },
              "encoding": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/organizer/my-events": {
      "get": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Get organizer events",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{id}": {
      "get": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Get event by id",
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Delete event",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{id}/date-location": {
      "put": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Update date and location",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "startDate": "2026-05-10",
                "endDate": "2026-05-10",
                "startTime": "10:30 AM",
                "eventType": "online",
                "meetingLink": "https://meet.google.com/abc-defg-hij",
                "venueAddress": null
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{id}/tickets": {
      "put": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Update event tickets",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "ticketType": "paid",
                "ticketTiers": [
                  {
                    "name": "General",
                    "price": 499,
                    "quantity": 100
                  },
                  {
                    "name": "VIP",
                    "price": 1499,
                    "quantity": 20
                  }
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{id}/settings": {
      "put": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Update event settings",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "visibility": "public",
                "refundPolicy": "partial_refund",
                "coupons": [
                  {
                    "code": "EARLY20",
                    "discountType": "percentage",
                    "discountValue": 20,
                    "maxUsage": 100
                  }
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{id}/rules": {
      "put": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Update event rules",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "rules": [
                  {
                    "title": "Entry",
                    "content": "Valid ticket required"
                  },
                  {
                    "title": "Conduct",
                    "content": "Be respectful to all participants"
                  }
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{id}/publish": {
      "put": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Publish event",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{id}/draft": {
      "put": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Save event draft",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "dummy": "value"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{id}/cancel": {
      "put": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Cancel event",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{eventId}/ticket-overview": {
      "get": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Get ticket overview",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{eventId}/overview": {
      "get": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Get event overview",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{eventId}/attendees-stats": {
      "get": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Get attendees stats",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{eventId}/attendees": {
      "get": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "List attendees",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{eventId}/attendees/{registrationId}/checkin": {
      "post": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Check in attendee",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          },
          {
            "name": "registrationId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d2222"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{eventId}/attendees/{registrationId}/refund/approve": {
      "post": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Approve attendee refund",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          },
          {
            "name": "registrationId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d2222"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{eventId}/attendees/{registrationId}/refund/reject": {
      "post": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Reject attendee refund",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          },
          {
            "name": "registrationId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d2222"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{eventId}/meeting/start": {
      "post": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Start online meeting",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{eventId}/meeting": {
      "get": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "Get active meeting",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/events/{eventId}/meeting/end": {
      "post": {
        "tags": [
          "Organizer Events"
        ],
        "summary": "End meeting",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/community": {
      "get": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "List communities",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Create community",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "multipart/form-data": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "dummy": "value"
              },
              "encoding": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/community/{communityId}": {
      "get": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Get community detail",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "communityId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d3333"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Update community",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "communityId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d3333"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "multipart/form-data": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "dummy": "value"
              },
              "encoding": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Delete community",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "communityId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d3333"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/community/{communityId}/stats": {
      "get": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Get community stats",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "communityId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d3333"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/community/{communityId}/add-members": {
      "get": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Search users to add in community",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "communityId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d3333"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/community/{communityId}/members": {
      "post": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Add members to community",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "communityId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d3333"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "memberIds": [
                  "6633a0c1af6b5b9a9a4d1001",
                  "6633a0c1af6b5b9a9a4d1002"
                ]
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/community/{communityId}/members/{memberId}": {
      "delete": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Remove member from community",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "communityId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d3333"
            }
          },
          {
            "name": "memberId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d4444"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/community/{communityId}/messages": {
      "get": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Get community messages",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "communityId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d3333"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Send text message to community",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "communityId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d3333"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "text": "Welcome everyone to our event community."
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/community/{communityId}/messages/image": {
      "post": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Send community image message",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "communityId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d3333"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "multipart/form-data": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "text": "Welcome everyone to our event community."
              },
              "encoding": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/community/{communityId}/messages/audio": {
      "post": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Send community audio message",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "communityId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d3333"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "multipart/form-data": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "text": "Welcome everyone to our event community."
              },
              "encoding": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/community/{communityId}/messages/{messageId}": {
      "delete": {
        "tags": [
          "Organizer Community"
        ],
        "summary": "Delete community message",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "communityId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d3333"
            }
          },
          {
            "name": "messageId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d6666"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/messages": {
      "get": {
        "tags": [
          "Organizer Messages"
        ],
        "summary": "Get direct message conversations",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/messages/conversation/{userId}": {
      "post": {
        "tags": [
          "Organizer Messages"
        ],
        "summary": "Get or create conversation",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d9999"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/messages/{conversationId}": {
      "get": {
        "tags": [
          "Organizer Messages"
        ],
        "summary": "Get direct messages",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "conversationId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d5555"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "Organizer Messages"
        ],
        "summary": "Send direct text message",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "conversationId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d5555"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "text": "Hi, thanks for joining the event."
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/messages/{conversationId}/image": {
      "post": {
        "tags": [
          "Organizer Messages"
        ],
        "summary": "Send direct image message",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "conversationId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d5555"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "multipart/form-data": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "text": "Hi, thanks for joining the event."
              },
              "encoding": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/messages/{conversationId}/audio": {
      "post": {
        "tags": [
          "Organizer Messages"
        ],
        "summary": "Send direct audio message",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "conversationId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d5555"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "multipart/form-data": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "text": "Hi, thanks for joining the event."
              },
              "encoding": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/messages/{conversationId}/{messageId}": {
      "delete": {
        "tags": [
          "Organizer Messages"
        ],
        "summary": "Delete direct message",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "conversationId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d5555"
            }
          },
          {
            "name": "messageId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d6666"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/payment-history": {
      "get": {
        "tags": [
          "Organizer Payment"
        ],
        "summary": "Get payment history",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/payment-history/methods": {
      "get": {
        "tags": [
          "Organizer Payment"
        ],
        "summary": "Get payment methods",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "Organizer Payment"
        ],
        "summary": "Add payment method",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "accountNumber": "123456789012",
                "holderName": "Akhil Raj",
                "ifsc": "HDFC0123456",
                "type": "Bank"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/payment-history/{eventId}": {
      "get": {
        "tags": [
          "Organizer Payment"
        ],
        "summary": "Get event payment history",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d1111"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/payment-history/methods/{methodId}": {
      "put": {
        "tags": [
          "Organizer Payment"
        ],
        "summary": "Update payment method",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "methodId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d7777"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "holderName": "Akhil R",
                "setDefault": true
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "Organizer Payment"
        ],
        "summary": "Delete payment method",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "methodId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d7777"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/support": {
      "get": {
        "tags": [
          "Organizer Support"
        ],
        "summary": "Get support options",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/support/email": {
      "post": {
        "tags": [
          "Organizer Support"
        ],
        "summary": "Send support email",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "subject": "Payout delayed",
                "message": "Please check payout status for my last event."
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/support/chat/start": {
      "post": {
        "tags": [
          "Organizer Support"
        ],
        "summary": "Start support chat",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/support/chat/{chatId}": {
      "get": {
        "tags": [
          "Organizer Support"
        ],
        "summary": "Get support chat messages",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "chatId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d8888"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/support/chat/{chatId}/message": {
      "post": {
        "tags": [
          "Organizer Support"
        ],
        "summary": "Send support chat message",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "chatId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "example": "6633a0c1af6b5b9a9a4d8888"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "message": "Need help with attendee refund flow."
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/profile": {
      "get": {
        "tags": [
          "Organizer Profile"
        ],
        "summary": "Get organizer profile",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "Organizer Profile"
        ],
        "summary": "Update organizer profile",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "multipart/form-data": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "name": "Akhil Raj",
                "designation": "Founder",
                "company": "MeetNex Events",
                "bio": "Updated profile bio",
                "organizationName": "MeetNex Organizer Studio"
              },
              "encoding": {}
            },
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "name": "Akhil Raj",
                "designation": "Founder",
                "company": "MeetNex Events",
                "bio": "Updated profile bio",
                "organizationName": "MeetNex Organizer Studio"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "Organizer Profile"
        ],
        "summary": "Delete organizer account",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "password": "Meetnex@456"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/profile/complete": {
      "post": {
        "tags": [
          "Organizer Profile"
        ],
        "summary": "Complete organizer profile",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "multipart/form-data": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "industry": "Technology",
                "sector": "Events",
                "location": "Bengaluru",
                "bio": "Tech conference organizer with 5+ years of experience."
              },
              "encoding": {}
            },
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "industry": "Technology",
                "sector": "Events",
                "location": "Bengaluru",
                "bio": "Tech conference organizer with 5+ years of experience."
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/profile/change-password": {
      "put": {
        "tags": [
          "Organizer Profile"
        ],
        "summary": "Change organizer password",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "currentPassword": "Meetnex@123",
                "newPassword": "Meetnex@456",
                "confirmPassword": "Meetnex@456"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/profile/settings": {
      "get": {
        "tags": [
          "Organizer Profile"
        ],
        "summary": "Get organizer settings",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/profile/settings/notifications": {
      "put": {
        "tags": [
          "Organizer Profile"
        ],
        "summary": "Toggle organizer notifications",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/DummyObject"
              },
              "example": {
                "notificationsEnabled": true
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/profile/privacy-policy": {
      "get": {
        "tags": [
          "Organizer Profile"
        ],
        "summary": "Get privacy policy",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/organizer/profile/logout": {
      "post": {
        "tags": [
          "Organizer Profile"
        ],
        "summary": "Logout organizer",
        "security": [
          {
            "bearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response",
            "content": {
              "application/json": {
                "example": {
                  "success": true,
                  "message": "Request processed successfully",
                  "data": {
                    "id": "6633a0c1af6b5b9a9a4d0001"
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}

export default organizerSwaggerSpec
