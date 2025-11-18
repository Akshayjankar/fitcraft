// app.js
document.addEventListener('DOMContentLoaded', () => {
    const userProfileForm = document.getElementById('user-profile-form');
    const workoutPlanSection = document.getElementById('workout-plan');

    const beginnerWorkouts = {
        chest: ['Push-ups', 'Dumbbell Chest Press', 'Incline Dumbbell Flyes'],
        back: ['Assisted Pull-ups', 'Dumbbell Rows', 'Lat Pulldowns'],
        legs: ['Bodyweight Squats', 'Lunges', 'Leg Press'],
        shoulders: ['Dumbbell Shoulder Press', 'Lateral Raises', 'Front Raises'],
        arms: ['Dumbbell Bicep Curls', 'Tricep Pushdowns', 'Hammer Curls'],
        core: ['Planks', 'Crunches', 'Russian Twists'],
        cardio: ['Brisk Walking', 'Stationary Bike', 'Swimming']
    };

    const intermediateWorkouts = {
        chest: ['Barbell Bench Press', 'Incline Dumbbell Press', 'Cable Flyes'],
        back: ['Pull-ups', 'Barbell Rows', 'T-Bar Rows'],
        legs: ['Barbell Squats', 'Romanian Deadlifts', 'Leg Extensions'],
        shoulders: ['Military Press', 'Arnold Press', 'Upright Rows'],
        arms: ['EZ-Bar Curls', 'Skull Crushers', 'Preacher Curls'],
        core: ['Hanging Leg Raises', 'Cable Crunches', 'Pallof Press'],
        cardio: ['Jogging', 'Rowing Machine', 'HIIT Workouts']
    };

    const advancedWorkouts = {
        chest: ['Incline Barbell Bench Press', 'Dips', 'Decline Dumbbell Press'],
        back: ['Weighted Pull-ups', 'Deadlifts', 'Pendlay Rows'],
        legs: ['Front Squats', 'Bulgarian Split Squats', 'Hack Squats'],
        shoulders: ['Push Press', 'Face Pulls', 'Dumbbell Shrugs'],
        arms: ['Weighted Chin-ups', 'Close-Grip Bench Press', 'Barbell 21s'],
        core: ['Dragon Flags', 'Ab Wheel Rollouts', 'Weighted Planks'],
        cardio: ['Sprinting', 'Plyometrics', 'Boxing']
    };

    const over45Workouts = {
        chest: ['Wall Push-ups', 'Resistance Band Chest Press', 'Dumbbell Flyes'],
        back: ['TRX Rows', 'Seated Cable Rows', 'Resistance Band Pull-aparts'],
        legs: ['Chair Squats', 'Step-ups', 'Leg Curls'],
        shoulders: ['Seated Dumbbell Press', 'Resistance Band Lateral Raises', 'Wall Slides'],
        arms: ['Resistance Band Curls', 'Tricep Dips (on chair)', 'Wrist Curls'],
        core: ['Modified Planks', 'Seated Leg Lifts', 'Pelvic Tilts'],
        cardio: ['Low-impact Aerobics', 'Elliptical Machine', 'Water Aerobics']
    };

    function createUserProfile(event) {
        event.preventDefault();
        const formData = new FormData(userProfileForm);
        const userData = Object.fromEntries(formData.entries());
        generateWorkoutPlan(userData);
    }

    function generateWorkoutPlan(userData) {
        const { name, age, gender, height, weight, 'body-type': bodyType, 'fitness-goal': fitnessGoal, 'experience-level': experienceLevel, 'days-per-week': daysPerWeek, 'equipment-access': equipmentAccess } = userData;

        let workoutPlan = `
            <h3>Personalized Workout Plan for ${name}</h3>
            <p>Age: ${age} | Gender: ${gender} | Height: ${height}cm | Weight: ${weight}kg</p>
            <p>Body Type: ${bodyType} | Goal: ${fitnessGoal} | Experience: ${experienceLevel}</p>
            <p>Days per Week: ${daysPerWeek} | Equipment: ${equipmentAccess}</p>
            <h4>Weekly Plan:</h4>
            ${generateWorkoutTable(experienceLevel, age, daysPerWeek, fitnessGoal)}
        `;

        // Add recommended tips
        workoutPlan += generateAITips(age, experienceLevel, fitnessGoal);

        // Add YouTube video recommendations
        workoutPlan += generateYouTubeRecommendations(experienceLevel, age);

        workoutPlanSection.innerHTML = workoutPlan;
    }

    function generateWorkoutTable(experienceLevel, age, daysPerWeek, fitnessGoal) {
        let workouts;
        if (age > 45) {
            workouts = over45Workouts;
        } else if (experienceLevel === 'beginner') {
            workouts = beginnerWorkouts;
        } else if (experienceLevel === 'intermediate') {
            workouts = intermediateWorkouts;
        } else {
            workouts = advancedWorkouts;
        }

        let workoutSplit;
        if (daysPerWeek <= 3) {
            workoutSplit = ['Full Body', 'Rest', 'Full Body', 'Rest', 'Full Body', 'Rest', 'Rest'];
        } else if (daysPerWeek <= 4) {
            workoutSplit = ['Upper Body', 'Lower Body', 'Rest', 'Upper Body', 'Lower Body', 'Rest', 'Rest'];
        } else {
            workoutSplit = ['Push', 'Pull', 'Legs', 'Rest', 'Push', 'Pull', 'Legs'];
        }

        let table = `
            <table style="width: 100%; border-collapse: separate; border-spacing: 0 15px; color: #fff; background-color: #1a1a1a; font-family: Arial, sans-serif; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                <thead>
                    <tr style="background-color: #cc0000; color: white;">
                        <th style="padding: 15px; text-align: left; border-radius: 5px 0 0 5px;">Day</th>
                        <th style="padding: 15px; text-align: left;">Workout</th>
                        <th style="padding: 15px; text-align: left; border-radius: 0 5px 5px 0;">Exercises</th>
                    </tr>
                </thead>
                <tbody>
        `;

        for (let i = 0; i < 7; i++) {
            const dayWorkout = workoutSplit[i];
            table += `
                <tr style="background-color: #2b2b2b; box-shadow: 0 2px 4px rgba(0,0,0,0.08);">
                    <td style="padding: 15px; border-radius: 5px 0 0 5px;">Day ${i + 1}</td>
                    <td style="padding: 15px;">${dayWorkout}</td>
                    <td style="padding: 15px; border-radius: 0 5px 5px 0;">
            `;
            
            if (dayWorkout === 'Rest') {
                table += 'Rest and Recovery';
            } else {
                if (dayWorkout === 'Full Body') {
                    Object.keys(workouts).forEach(muscleGroup => {
                        table += `${workouts[muscleGroup][0]}<br>`;
                    });
                    if (fitnessGoal === 'fat-loss') {
                        table += `${workouts.cardio[0]}<br>${workouts.cardio[1]}<br>`;
                    }
                } else if (dayWorkout === 'Upper Body') {
                    ['chest', 'back', 'shoulders', 'arms'].forEach(muscleGroup => {
                        table += `${workouts[muscleGroup][0]}<br>${workouts[muscleGroup][1]}<br>`;
                    });
                } else if (dayWorkout === 'Lower Body' || dayWorkout === 'Legs') {
                    ['legs', 'core'].forEach(muscleGroup => {
                        workouts[muscleGroup].forEach(exercise => {
                            table += `${exercise}<br>`;
                        });
                    });
                    if (fitnessGoal === 'fat-loss') {
                        workouts.cardio.forEach(exercise => {
                            table += `${exercise}<br>`;
                        });
                    }
                } else if (dayWorkout === 'Push') {
                    ['chest', 'shoulders', 'arms'].forEach(muscleGroup => {
                        workouts[muscleGroup].slice(0, 2).forEach(exercise => {
                            table += `${exercise}<br>`;
                        });
                    });
                } else if (dayWorkout === 'Pull') {
                    ['back', 'arms'].forEach(muscleGroup => {
                        workouts[muscleGroup].forEach(exercise => {
                            table += `${exercise}<br>`;
                        });
                    });
                }
            }
            table += `
                    </td>
                </tr>
            `;
        }
        table += `
                </tbody>
            </table>
        `;
        return table;
    }

    function generateAITips(age, experienceLevel, fitnessGoal) {
        let tips = '<h4>Recommended Tips:</h4><ul style="color: #fff; background-color: #2b2b2b; padding: 20px; border-radius: 5px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">';
        
        // General tips
        tips += '<li>Stay consistent with your workouts and give your body time to adapt and improve.</li>';
        tips += '<li>Proper nutrition is crucial. Ensure you\'re eating a balanced diet with adequate protein, complex carbohydrates, and healthy fats.</li>';
        tips += '<li>Stay hydrated before, during, and after your workouts.</li>';
        
        // Age-specific tips
        if (age > 45) {
            tips += '<li>Focus on maintaining flexibility and joint health. Consider adding yoga or stretching sessions to your routine.</li>';
            tips += '<li>Listen to your body and allow for longer recovery periods if needed.</li>';
        } else {
            tips += '<li>Challenge yourself, but remember to progress gradually to avoid injury.</li>';
        }
        
        // Experience-level tips
        if (experienceLevel === 'beginner') {
            tips += '<li>Focus on mastering proper form before increasing weights or intensity.</li>';
            tips += '<li>Don\'t be afraid to ask for help or guidance from gym staff or experienced lifters.</li>';
        } else if (experienceLevel === 'advanced') {
            tips += '<li>Consider incorporating periodization into your training to continue making progress.</li>';
            tips += '<li>Experiment with advanced techniques like drop sets, supersets, or pyramid training to shock your muscles.</li>';
        }
        
        // Goal-specific tips
        if (fitnessGoal === 'fat-loss') {
            tips += '<li>Incorporate high-intensity interval training (HIIT) for maximum calorie burn.</li>';
            tips += '<li>Create a slight calorie deficit through a combination of diet and exercise.</li>';
        } else if (fitnessGoal === 'muscle-gain') {
            tips += '<li>Ensure you\'re in a slight calorie surplus and consuming adequate protein (1.6-2.2g per kg of body weight).</li>';
            tips += '<li>Focus on progressive overload by gradually increasing weights or reps.</li>';
        } else if (fitnessGoal === 'strength') {
            tips += '<li>Concentrate on compound movements and lower rep ranges (3-5 reps) for main lifts.</li>';
            tips += '<li>Allow for longer rest periods between sets to maximize strength gains.</li>';
        }
        
        tips += '</ul>';
        return tips;
    }

    function generateYouTubeRecommendations(experienceLevel, age) {
        const videoUrls = {
            beginner: ['https://youtu.be/yynvJx-J3UY?si=T8grTZg7krNQKDgT', 'https://youtu.be/8-SEPTAkNLk?si=E3vsBc7FnIEjyFxN', 'https://youtu.be/7KyCa2hh8so?si=seoGuaoUQz04Ch9F'],
            intermediate: ['https://youtu.be/yynvJx-J3UY?si=T8grTZg7krNQKDgT', 'https://youtu.be/8-SEPTAkNLk?si=E3vsBc7FnIEjyFxN', 'https://youtu.be/7KyCa2hh8so?si=seoGuaoUQz04Ch9F'],
            advanced: ['https://youtu.be/yynvJx-J3UY?si=T8grTZg7krNQKDgT', 'https://youtu.be/8-SEPTAkNLk?si=E3vsBc7FnIEjyFxN', 'https://youtu.be/7KyCa2hh8so?si=seoGuaoUQz04Ch9F'],
            over45: ['https://youtu.be/hJbRpHZr_d0?si=-ci0tqeeCY0wdoxe', 'https://youtu.be/s2NQhpFGIOg?si=S9Bt6apFmHJHlZ8P', 'https://youtu.be/s2NQhpFGIOg?si=S9Bt6apFmHJHlZ8P']
        };

        const relevantVideos = age > 45 ? videoUrls.over45 : videoUrls[experienceLevel];
        
        let videoSection = `
            <h2>Recommended Workout Videos:</h2>
            <div style="display: flex; flex-wrap: wrap; gap: 20px; justify-content: center;">
        `;
        
        relevantVideos.forEach(url => {
            const videoId = extractVideoId(url);
            if (videoId) {
                videoSection += `
                    <div style="flex: 1 1 300px; max-width: 560px;">
                        <iframe width="100%" height="315" src="https://www.youtube.com/embed/${videoId}" frameborder="0" allowfullscreen></iframe>
                    </div>
                `;
            }
        });
        
        videoSection += '</div>';
        return videoSection;
    }

    function extractVideoId(url) {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    }

    