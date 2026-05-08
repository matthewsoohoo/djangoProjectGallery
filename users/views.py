from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages

from actions.models import Action
from users.models import Employee


# Create your views here.

# view for registering a user
def register(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        email = request.POST.get('email')
        checkbox = request.POST.get('role')
        user = User.objects.create_user(username, email, password)
        if checkbox:
            u = Employee.objects.get(user=user)
            u.role = "admin"
            u.save()
        action = Action(
            user=user,
            verb="was created"
        )
        action.save()
        messages.add_message(request, messages.SUCCESS,
                             "You successfully registered with username: %s" % user.username)
        return redirect('gallery:admin')
    else:
        return render(request,
                      "users/user/register.html"
                      )

# display and update the user's profile
def profile(request, username):
    # grabbing the user and updating it based on the forms
    user1 = get_object_or_404(User, username=username)
    user = User.objects.get(username=username)
    if request.method == 'POST':
        if request.POST.get("email"):
            user.email = request.POST.get("email")
        if request.POST.get("first_name"):
            user.first_name = request.POST.get("first_name")
        if request.POST.get("last_name"):
            user.last_name = request.POST.get("last_name")
        if request.POST.get("art_outreach"):
            user.employee.art_outreach = True
        else:
            user.employee.art_outreach = False
        if request.POST.get("reception"):
            user.employee.reception = True
        else:
            user.employee.reception = False
        user.save()
        action = Action(
            user=user,
            verb="edited their profile"
        )
        action.save()
    #     grabbing the actions that the user did
    actions = Action.objects.all().order_by('-created')
    actions = actions.filter(user=user)
    return render(request,
                  "users/user/profile.html",
                  {"user": user1, "actions": actions}
                  )


# login request
def login_user(request):
    username = request.POST.get("username")
    pw = request.POST.get("password")
    user = authenticate(username=username, password=pw)
    if user is not None:
        request.session['username'] = username
        request.session['role'] = user.employee.role
        messages.add_message(request, messages.SUCCESS,
                             "You have successfully logged in")

    else:
        messages.add_message(request, messages.WARNING,
                             "Invalid username or password.")
    return redirect('gallery:galleryShiftList', sort_type="date")


# logging out deletes the username and role associated in the session to clear permissions
def logout_user(request):
    del request.session['username']
    del request.session['role']
    return redirect('gallery:home')
