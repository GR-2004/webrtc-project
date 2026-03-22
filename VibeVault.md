**VibeVault**

1. **Overview:** VibeVault is a real-time audio communication platform that enables users to create and join rooms for secure voice interactions. Users can participate in conversations as listeners or speakers and interact with others in both public and private rooms. The platform is designed to enable secure and seamless real-time voice communication between participants.

2. **Product Requirements**  
* Users should be able to view a list of available public rooms.  
* Users should be able to search and filter rooms by room name or description.  
* Users should be able to join an existing room.  
* Users should be able to create a new room.  
* The room creator should be able to promote other participants to speakers.

3. **Tech Stack**  
   	**Frontend:**  
* React  
* Typescript  
* Zustand

		**Backend:**

* Node.js  
* Express  
* Socket.IO

		**Real-time Communication**

* WebRTC

		**Database**

* PostgreSQL


4. **Room Types**

	The platform supports two types of rooms:  
		**Public Room:** Any authenticated user can view and join the room.  
**Private Room:** Access to the room is restricted. Users can only join using a private invitation link.

5. **Screens / Pages**

	**Home Page:**  
		**Purpose:** Introduces the platform and explains its core functionality.  
		**Components:**

* Hero Section  
* Platform description  
* Features section  
* Call to action button

**Login Page:**  
	**Purpose**: Allows registered users to authenticate and access the platform.  
	**Components**: 

* Username input field  
* Password input field  
* Login button  
* Link to Register page  
* Link to Forgot Password

	**Actions**: Users enter their credentials and submit the form to log in.

**Register Page:**  
	**Purpose:** Allows new users to create an account.  
	**Components:** 

* First name input  
* Last name input  
* Email input  
* Password input  
* Register button

	**Actions:**

* Users submit their information to create a new account.

**Room List Page:**  
**Purpose:** Displays a list of available public rooms and allows users to discover and join conversations.  
**Components:**

* **Search Box:** Allows users to search for rooms by room name or description.  
* **Room List:** Displays a list of available public rooms.  
* **Create Button:** Allows users to create rooms.  
* **Room Card:** Each room card contains:  
  * Room name or description  
  * Total number of online users  
  * Room creator name  
  * Join button

		**Action:**

* Users can select a room card to join the room.

	**Room Page:**  
		**Purpose:** Allows users to participate in a real time audio conversation.  
		**Components:**

* Room Header  
  * Room name  
  * Creator name  
* Participants Section  
  * Speakers list  
  * Listeners list  
* Audio controls  
  * Mute microphone  
  * Unmute microphone  
  * Leave room

		**Actions:**

* Users can listen to the conversation.  
* Speakers can enable or disable their microphone.

	**Create Room:**  
		**Purpose:** Allows users to create a new conversation room.  
		**Components:**

* Room name input  
* Room description input  
* Room type selector (Public / Private)  
* Create room button

		**Actions:**

* Users submit the form to create a new room.

	**Profile Page:**  
		**Purpose:** Allows users to view and update their profile information.  
		**Components:**

* Avatar upload  
* Name field  
* Username field  
* Email field  
* Password update option  
* Save profile button

		Actions: 

* Users can update their profile details and save the changes.

6. **Component Architecture**  
   The frontend follows a component-based architecture where UI elements are divided into reusable and feature-specific components.  
1. **UI Components (Reusable)**

   These components are generic and reusable across multiple parts of the application.

   **Examples:**

* Button  
* Avatar  
* Modal  
* Input  
* Card  
* Loader  
  	B. **Layout Components**  
  		Components responsible for application layout and navigation.  
  		**Example:**  
* Navbar  
* PageLayout  
* AuthLayout

		C. **Feature Components**  
			Components specific to application features.  
			**Room Components:**

* RoomCard  
* RoomHeader  
* SpeakerList  
* ListenersList  
* AudioControls

			**Authentication Components:**

* LoginForm  
* RegisterForm

			**Profile Components:**

* ProfileForm  
* AvatarUpload

	

7.  **API Design**

   **Authentication:** 

   

| Method | API Endpoint |
| :---- | :---- |
| POST | /auth/register |
| POST | /auth/login |
| POST | /auth/logout |
| POST | /auth/forgot-password |
| POST | /auth/reset-password |

	  
		**User APIs:**

| Method | API Endpoint |
| :---- | :---- |
| GET | /users/me |
| PUT | /users/me |
| DELETE | /users/me |

		  
**Rooms**

| Method | API Endpoint |
| :---- | :---- |
| GET | /rooms |
| POST | /rooms |
| GET | /rooms/:id |
| POST | /rooms/:id/join |
| POST | /rooms/:id/leave |

		

8. **Database Design**

	**Users Table**  
		

| Column | Types | Constraints |
| :---- | :---- | :---- |
| id | UUID | Primary Key |
| first\_name | VARCHAR(50) | NOT NULL |
| last\_name | VARCHAR(50) | NOT NULL |
| username | VARCHAR(50) | UNIQUE, NOT NULL |
| email | VARCHAR(255) | UNIQUE, NOT NULL |
| password\_hash | TEXT | NOT NULL |
| avatar\_url | TEXT | NULL |
| created\_at | TIMESTAMP | DEFAULT CURRENT\_TIMESTAMP |
| updated\_at | TIMESTAMP | DEFAULT CURRENT\_TIMESTAMP |

**Indexes**  
	UNIQUE(username)  
UNIQUE(email)

**Rooms Table**  
		

| Column | Types | Constraints |
| :---- | :---- | :---- |
| id | UUID | Primary Key |
| name | VARCHAR(255) | NOT NULL |
| description | TEXT | NULL |
| room\_type | ENUM(‘public’, ‘private’) | NOT NULL |
| creator\_id | UUID | FK → users.id |
| is\_active | BOOLEAN | DEFAULT TRUE |
| created\_at | TIMESTAMP | DEFAULT CURRENT\_TIMESTAMP |

**Indexes**  
INDEX(room\_type)  
INDEX(is\_active)  
INDEX(creator\_id)

**Room Participants Table**  
		

| Column | Types | Constraints |
| :---- | :---- | :---- |
| id | UUID | Primary Key |
| room\_id | UUID | FK → rooms.id |
| user\_id | UUID | FK → users.id |
| role | ENUM(‘speaker’, ‘listener’) | NOT NULL |
| joined\_at | TIMESTAMP | DEFAULT CURRENT\_TIMESTAMP |
| left\_at | TIMESTAMP | NULL |

**Indexes**  
INDEX(room\_id)  
INDEX(user\_id)  
**Constraints**  
UNIQUE(room\_id, user\_id)

	  
**Tokens Table**  
		

| Column | Types | Constraints |
| :---- | :---- | :---- |
| id | UUID | Primary Key |
| token\_hash | VARCHAR(64) | NOT NULL |
| user\_id | UUID | FK → users.id |
| type | TEXT | NOT NULL |
| is\_revoked | BOOLEAN | DEFAULT FALSE |
| created\_at | TIMESTAMP | DEFAULT CURRENT\_TIMESTAMP |
| expires\_at | TIMESTAMP | NOT NULL |

	  
	

9. **Real Time Architecture**  
* WebRTC for audio   
* Socket.IO for signaling  
* Peer connections  
* Rooms events: join\_room, leave\_room, mute\_user, add\_speaker, 

10. **State Management**  
* Zustand: Auth State, Current room, Audio State, User profile

11. **Security & Authentication**  
* JWT tokens  
* Protected routes  
* Room access control  
* Rate limiting

	

12.  **Edge Cases**  
* User disconnects  
* Network loss  
* Room creator leaves  
* Mic permission denied

13. **Future Enhancements**  
* Room recording  
* Text chat in room  
* Notifications  
* Moderation tools