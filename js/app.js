var app = angular.module("TechFestApp", []);


app.controller("techFestController", function ($scope) {


    // ==========================================
    // TASK 1: EVENT DASHBOARD
    // ==========================================

    $scope.eventName = "TechFest 2026";

    $scope.organizer =
        "University Administration";

    $scope.participantCount = 0;

    $scope.eventDate = new Date();

    $scope.registrationFee = 50;

    $scope.organizerColor = "blue";


    // ==========================================
    // TASK 2: PARTICIPANT LIST
    // ==========================================

    $scope.participants = [

        {
            name: "Alice",
            email: "alice@student.edu",
            phone: "9876543210",
            category: "AI"
        },

        {
            name: "Bob",
            email: "bob@student.edu",
            phone: "9876543211",
            category: "Web Development"
        }

    ];


    // ==========================================
    // TASK 3: CATEGORIES
    // ==========================================

    $scope.categories = [

        "AI",

        "Web Development",

        "Cyber Security",

        "Cloud Computing",

        "Robotics",

        "IoT"

    ];


    // Select first category by default

    $scope.selectedCategory =
        $scope.categories[0];


    // ==========================================
    // NEW PARTICIPANT OBJECT
    // ==========================================

    $scope.newParticipant = {};


    // ==========================================
    // TASK 8 & 9:
    // FORM SUBMISSION
    // ==========================================

    $scope.submitRegistration =
        function (form) {


            // Check whether form is valid

            if (form.$valid) {


                // Create participant object

                var participant = {

                    name:
                        $scope.newParticipant.name,

                    email:
                        $scope.newParticipant.email,

                    phone:
                        $scope.newParticipant.phone,

                    category:
                        $scope.newParticipant.category

                };


                // Add participant to array

                $scope.participants.push(
                    participant
                );


                // Clear input fields

                $scope.newParticipant = {};


                // Reset form state

                form.$setPristine();

                form.$setUntouched();


                // Success message

                alert(
                    "Participant registered successfully!"
                );

            }

        };


});