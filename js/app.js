var app = angular.module("TechFestApp", []);


app.controller("techFestController", function ($scope) {



    $scope.eventName = "TechFest 2026";

    $scope.organizer =
        "University Administration";

    $scope.participantCount = 0;

    $scope.eventDate = new Date();

    $scope.registrationFee = 50;

    $scope.organizerColor = "blue";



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



    $scope.categories = [

        "AI",

        "Web Development",

        "Cyber Security",

        "Cloud Computing",

        "Robotics",

        "IoT"

    ];


    $scope.selectedCategory =
        $scope.categories[0];


 

    $scope.newParticipant = {};


  

    $scope.submitRegistration =
        function (form) {


           

            if (form.$valid) {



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


                

                $scope.participants.push(
                    participant
                );


                

                $scope.newParticipant = {};


                // Reset form state

                form.$setPristine();

                form.$setUntouched();


               

                alert(
                    "Participant registered successfully!"
                );

            }

        };


});