from django.contrib.auth.models import User
from django.http import JsonResponse
from django.shortcuts import render

from actions.models import Action


# Create your views here.

def add_comment(request):
    is_ajax = request.headers.get('x-requested-with') == 'XMLHttpRequest'
    # check for ajax and search for the shift
    if is_ajax and request.method == "POST":
        userID = request.POST.get('user')
        user = User.objects.get(pk=userID)
        try:


            # action = Action(
            #     user=user,
            #     verb="had their role changed"
            # )
            # action.save()
            return JsonResponse({'success': 'success', 'role': user.employee.role}, status=200)
        except:
            # return when the user doesn't exist somehow
            User.DoesNotExist
        return JsonResponse({'error': 'No user with that ID'}, status=200)
    # return for invalid ajax
    else:
        return JsonResponse({'error': 'Invalid Ajax request'}, status=400)