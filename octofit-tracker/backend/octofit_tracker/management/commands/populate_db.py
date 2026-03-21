from django.core.management.base import BaseCommand
from octofit_tracker.models import User, Team, Activity, Leaderboard, Workout
from datetime import date


class Command(BaseCommand):
    help = 'Populate the octofit_db database with test data'

    def handle(self, *args, **kwargs):
        # Clear existing data
        Leaderboard.objects.all().delete()
        Activity.objects.all().delete()
        User.objects.all().delete()
        Team.objects.all().delete()
        Workout.objects.all().delete()

        self.stdout.write('Deleted existing data.')

        # Create Teams
        team_marvel = Team.objects.create(name='Team Marvel', description='Earth\'s mightiest heroes')
        team_dc = Team.objects.create(name='Team DC', description='DC Universe superheroes')

        self.stdout.write('Created teams.')

        # Create Users (superheroes)
        users = [
            User(email='ironman@avengers.com', name='Tony Stark', team='Team Marvel'),
            User(email='spiderman@avengers.com', name='Peter Parker', team='Team Marvel'),
            User(email='blackwidow@avengers.com', name='Natasha Romanoff', team='Team Marvel'),
            User(email='captainamerica@avengers.com', name='Steve Rogers', team='Team Marvel'),
            User(email='thor@avengers.com', name='Thor Odinson', team='Team Marvel'),
            User(email='batman@dc.com', name='Bruce Wayne', team='Team DC'),
            User(email='superman@dc.com', name='Clark Kent', team='Team DC'),
            User(email='wonderwoman@dc.com', name='Diana Prince', team='Team DC'),
            User(email='flash@dc.com', name='Barry Allen', team='Team DC'),
            User(email='aquaman@dc.com', name='Arthur Curry', team='Team DC'),
        ]
        User.objects.bulk_create(users)

        self.stdout.write('Created users.')

        # Fetch created users for Activity association
        ironman = User.objects.get(email='ironman@avengers.com')
        spiderman = User.objects.get(email='spiderman@avengers.com')
        blackwidow = User.objects.get(email='blackwidow@avengers.com')
        captainamerica = User.objects.get(email='captainamerica@avengers.com')
        thor = User.objects.get(email='thor@avengers.com')
        batman = User.objects.get(email='batman@dc.com')
        superman = User.objects.get(email='superman@dc.com')
        wonderwoman = User.objects.get(email='wonderwoman@dc.com')
        flash = User.objects.get(email='flash@dc.com')
        aquaman = User.objects.get(email='aquaman@dc.com')

        # Create Activities
        activities = [
            Activity(user=ironman, type='flying', duration=60, points=30, date=date(2024, 1, 1)),
            Activity(user=spiderman, type='web-swinging', duration=45, points=25, date=date(2024, 1, 2)),
            Activity(user=blackwidow, type='martial arts', duration=60, points=30, date=date(2024, 1, 3)),
            Activity(user=captainamerica, type='running', duration=30, points=15, date=date(2024, 1, 4)),
            Activity(user=thor, type='hammer throw', duration=20, points=20, date=date(2024, 1, 5)),
            Activity(user=batman, type='training', duration=90, points=40, date=date(2024, 1, 1)),
            Activity(user=superman, type='flying', duration=60, points=30, date=date(2024, 1, 2)),
            Activity(user=wonderwoman, type='combat', duration=60, points=35, date=date(2024, 1, 3)),
            Activity(user=flash, type='running', duration=10, points=50, date=date(2024, 1, 4)),
            Activity(user=aquaman, type='swimming', duration=60, points=30, date=date(2024, 1, 5)),
        ]
        Activity.objects.bulk_create(activities)

        self.stdout.write('Created activities.')

        # Create Leaderboard entries
        leaderboard_entries = [
            Leaderboard(team=team_marvel, points=120),
            Leaderboard(team=team_dc, points=185),
        ]
        Leaderboard.objects.bulk_create(leaderboard_entries)

        self.stdout.write('Created leaderboard entries.')

        # Create Workouts
        workouts = [
            Workout(name='Stark Circuit', description='High-intensity tech-powered workout', suggested_points=30),
            Workout(name='Spider Agility', description='Agility and reflexes training', suggested_points=25),
            Workout(name='Widow Conditioning', description='Full-body conditioning and combat training', suggested_points=30),
            Workout(name='Shield Sprint', description='Endurance running and shield drills', suggested_points=20),
            Workout(name='Thunder Lift', description='Heavy strength training inspired by Thor', suggested_points=35),
            Workout(name='Bat Training', description='Dark Knight martial arts and strength routine', suggested_points=40),
            Workout(name='Kryptonian Power', description='Superhuman strength and endurance', suggested_points=50),
            Workout(name='Amazon Warrior', description='Warrior combat and strength exercises', suggested_points=35),
            Workout(name='Speed Force Run', description='Ultra-speed interval sprints', suggested_points=45),
            Workout(name='Atlantean Swim', description='Long distance ocean swimming', suggested_points=30),
        ]
        Workout.objects.bulk_create(workouts)

        self.stdout.write('Created workouts.')
        self.stdout.write(self.style.SUCCESS('Successfully populated the octofit_db database with superhero test data!'))
