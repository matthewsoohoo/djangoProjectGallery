from django.contrib.auth.models import User
from django.contrib.messages import success
from django.shortcuts import render, redirect
from django.contrib import messages

from actions.models import Action
from .models import GalleryShift
from comments.models import Comment
from django.http import JsonResponse
import datetime


# Create your views here.


# homepage
def home(request):
    actions = Action.objects.all().order_by('-created')[:30]
    return render(request,
                  "gallery/home.html",
                  {"actions": actions}
                  )


def admin(request):
    actions = Action.objects.all().order_by('-created')
    users = User.objects.all()
    return render(request,
                  "gallery/admin.html",
                  {"actions": actions, "users": users}
                  )


# chat page
def chat(request):
    return render(request,
                  "gallery/chat.html")


# the list, the default sort is by date
def gallery_shift_list(request, sort_type):
    galleryShifts = GalleryShift.objects.all().order_by(sort_type)

    return render(request,
                  "gallery/gallery_shift/list.html",
                  {"shifts": galleryShifts}
                  )


# the search results page. It just shows everything if there is no query
def gallery_search_results(request):
    galleryShifts = GalleryShift.objects.all()
    query = request.GET.get('searchList')
    if request.GET.get('searchList'):
        galleryShifts = galleryShifts.filter(employee__icontains=query)
    return render(request,
                  "gallery/gallery_shift/search_results.html",
                  {"shifts": galleryShifts, "searchList": query}
                  )


# the details page
def gallery_shift_detail(request, shiftId):
    shift = GalleryShift.objects.get(pk=shiftId)
    comments = Comment.objects.all()
    comments = comments.filter(shift=shift).order_by('-date')
    return render(request,
                  "gallery/gallery_shift/detail.html",
                  {"shift": shift, "comments": comments}
                  )


# editing a shift
def gallery_shift_edit(request, shiftId):
    shift = GalleryShift.objects.get(pk=shiftId)
    if request.method == 'POST':
        # process the form check for edits made
        # if request.POST.get("date"):
        #     shift.date = request.POST.get("date")
        if request.POST.get("startTime"):
            shift.sTime = request.POST.get("startTime")
        if request.POST.get("endTime"):
            shift.eTime = request.POST.get("endTime")
        if request.POST.get("employee"):
            shift.employee = request.POST.get("employee")
        if request.POST.get("students"):
            shift.numS = request.POST.get("students")
        if request.POST.get("nonStudents"):
            shift.numNS = request.POST.get("nonStudents")
        if request.POST.get("type"):
            shift.sType = request.POST.get("type")
        if request.POST.get("comm"):
            shift.comm = request.POST.get("comm")

        title = shift.date.strftime("%B %d, %Y") + " " + str(shift.sTime) + "-" + str(shift.eTime)
        shift.save()
        user = User.objects.get(username=request.session.get("username"))
        action = Action(
            user=user,
            verb="edited the shift",
            target=shift
        )
        action.save()
        messages.add_message(request, messages.INFO, "You successfully edited a shift: %s" % title)
        return redirect("gallery:galleryShiftDetail", shift.id)
    else:
        # show the form
        return render(request,
                      "gallery/gallery_shift/edit.html",
                      {"shift": shift}
                      )


# for deleting shifts
def delete_shift(request):
    shiftId = request.POST.get("id")
    shift = GalleryShift.objects.get(pk=shiftId)
    title = shift.date.strftime("%B %d, %Y") + " " + str(shift.sTime) + "-" + str(shift.eTime)
    shift.delete()
    user = User.objects.get(username=request.session.get("username"))
    action = Action(
        user=user,
        verb="deleted the shift",
        target=title
    )
    action.save()
    messages.add_message(request, messages.WARNING, "You successfully deleted a shift: %s" % title)
    return redirect('gallery:galleryShiftList', sort_type="date")


# adding shifts
def gallery_shift_add(request):
    if not request.session.get("username", False):
        return redirect('gallery:home')

    if request.method == 'POST':
        # process the form
        date = request.POST.get("date")
        startTime = request.POST.get("startTime")
        endTime = request.POST.get("endTime")
        employee = request.POST.get("employee")
        students = request.POST.get("students")
        nonStudents = request.POST.get("nonStudents")
        sType = request.POST.get("type")
        comm = request.POST.get("comm")
        user = User.objects.get(username=request.session.get("username"))

        # make new object
        newShift = GalleryShift(date=date,
                                sTime=startTime,
                                eTime=endTime,
                                employee=employee,
                                numS=students,
                                numNS=nonStudents,
                                sType=sType,
                                com=comm,
                                user=user)
        title = date + " " + str(startTime) + "-" + str(endTime)
        newShift.save()
        # log the action
        action = Action(
            user=user,
            verb="created the shift",
            target=newShift
        )
        action.save()
        # success message
        messages.add_message(request, messages.SUCCESS, "You successfully submitted a shift: %s" % title)
        return redirect("gallery:galleryShiftDetail", newShift.id)
    else:
        # show the form
        return render(request,
                      "gallery/gallery_shift/add.html"
                      )


# ajax for editing a comment
def edit_comment(request):
    is_ajax = request.headers.get('x-requested-with') == 'XMLHttpRequest'
    # check for ajax and search for the comment
    if is_ajax and request.method == "POST":
        # grab the data
        commentID = request.POST.get('comment_id')
        comment = Comment.objects.get(pk=commentID)
        username = request.POST.get('username')
        user = User.objects.get(username=username)
        text = request.POST.get('text')
        try:
            # update the database
            comment.text = text
            action = Action(
                user=user,
                verb="edited the comment",
                target=comment
            )
            action.save()
            return JsonResponse({'success': 'success', 'commentId': comment.id}, status=200)
        except:
            # return when the comment doesn't exist somehow
            Comment.DoesNotExist
        return JsonResponse({'error': 'No Comment with that ID'}, status=200)
    # return for invalid ajax
    else:
        return JsonResponse({'error': 'Invalid Ajax request'}, status=400)


# ajax for adding a comment
def delete_comment(request):
    is_ajax = request.headers.get('x-requested-with') == 'XMLHttpRequest'
    # check for ajax and search for the comment
    if is_ajax and request.method == "POST":
        # grab the data
        commentID = request.POST.get('comment_id')
        comment = Comment.objects.get(pk=commentID)
        username = request.POST.get('username')
        user = User.objects.get(username=username)
        try:
            # update the database
            text = comment.text
            comment.delete()
            action = Action(
                user=user,
                verb="deleted a comment"
            )
            action.save()
            return JsonResponse({'success': 'success', 'text': text}, status=200)
        except:
            # return when the comment doesn't exist somehow
            Comment.DoesNotExist
        return JsonResponse({'error': 'No comment with that ID'}, status=200)
    # return for invalid ajax
    else:
        return JsonResponse({'error': 'Invalid Ajax request'}, status=400)


def add_comment(request):
    is_ajax = request.headers.get('x-requested-with') == 'XMLHttpRequest'
    # check for ajax and search for the shift
    if is_ajax and request.method == "POST":
        # grab the data
        userID = request.POST.get('user')
        user = User.objects.get(username=userID)
        shift_id = request.POST.get('shift')
        shift = GalleryShift.objects.get(pk=shift_id)
        text = request.POST.get('text')
        try:
            # update the database
            comment = Comment(
                user=user,
                shift=shift,
                text=text
            )
            comment.save()
            action = Action(
                user=user,
                verb="created the comment",
                target=comment
            )
            action.save()
            return JsonResponse({'success': 'success', 'commentId': comment.id, 'username': comment.user.username,
                                 'date': comment.date, 'text': comment.text}, status=200)
        except:
            # return when the user doesn't exist somehow
            User.DoesNotExist
        return JsonResponse({'error': 'No user with that ID'}, status=200)
    # return for invalid ajax
    else:
        return JsonResponse({'error': 'Invalid Ajax request'}, status=400)


# ajax for making a user
def change_role(request):
    is_ajax = request.headers.get('x-requested-with') == 'XMLHttpRequest'
    # check for ajax and search for the user
    if is_ajax and request.method == "POST":
        userID = request.POST.get('user')
        user = User.objects.get(pk=userID)
        try:
            # change the role of the
            role = user.employee.role
            if role == "admin":
                user.employee.role = "regular"
            else:
                user.employee.role = "admin"
            user.employee.save()
            action = Action(
                user=user,
                verb="had their role changed"
            )
            action.save()
            return JsonResponse({'success': 'success', 'role': user.employee.role}, status=200)
        except:
            # return when the user doesn't exist somehow
            User.DoesNotExist
        return JsonResponse({'error': 'No user with that ID'}, status=200)
    # return for invalid ajax
    else:
        return JsonResponse({'error': 'Invalid Ajax request'}, status=400)


# ajax for changing the employee to the current logged in user
def take_shift(request):
    is_ajax = request.headers.get('x-requested-with') == 'XMLHttpRequest'
    # check for ajax and search for the shift
    if is_ajax and request.method == "POST":
        shift_id = request.POST.get('shift_id')
        user = request.POST.get('user')
        try:
            # check for if it was a student or non student button that was pressed
            shift = GalleryShift.objects.get(pk=shift_id)
            shift.employee = user
            shift.save()
            action = Action(
                user=User.objects.get(username=user),
                verb="took the shift",
                target=shift
            )
            action.save()
            return JsonResponse({'success': 'success', 'employee': shift.employee}, status=200)
        except:
            # return when the shift doesn't exist somehow
            GalleryShift.DoesNotExist
        return JsonResponse({'error': 'No shift with that ID'}, status=200)
    # return for invalid ajax
    else:
        return JsonResponse({'error': 'Invalid Ajax request'}, status=400)


# I was going to do tally up/down but that's the demo
def tally_up(request):
    is_ajax = request.headers.get('x-requested-with') == 'XMLHttpRequest'
    # check for ajax and search for the shift
    if is_ajax and request.method == "POST":
        shift_id = request.POST.get('shift_id')
        tally_type = request.POST.get('tally_type')
        try:
            # check for if it was a student or non student button that was pressed
            shift = GalleryShift.objects.get(pk=shift_id)
            if tally_type == "student":
                shift.numS = shift.numS + 1
                shift.save()
                return JsonResponse({'success': 'success', 'tally': shift.numS}, status=200)

            else:
                shift.numNS = shift.numNS + 1
                shift.save()
                return JsonResponse({'success': 'success', 'tally': shift.numNS}, status=200)
        except:
            # return when the shift doesn't exist somehow
            GalleryShift.DoesNotExist
        return JsonResponse({'error': 'No shift with that ID'}, status=200)
    # return for invalid ajax
    else:
        return JsonResponse({'error': 'Invalid Ajax request'}, status=400)

# I was trying to do a ajax sort but that didn't happen
# def sort_list(request):
#     is_ajax = request.headers.get('x-requested-with') == 'XMLHttpRequest'
#     # check for ajax and search for the shift
#     if is_ajax and request.method == "GET":
#         sort_type = request.GET.get('sort_type')
#         try:
#             if sort_type == "date":
#                 galleryShifts = GalleryShift.objects.all().order_by('date')
#                 return JsonResponse({'success': 'success', 'galleryShifts': galleryShifts}, status=200)
#
#             else:
#                 # two options at the moment so it's automatically the other
#                 galleryShifts = GalleryShift.objects.all().order_by('sType')
#                 return JsonResponse({'success': 'success', 'galleryShifts': galleryShifts}, status=200)
#         except:
#             # return when the shift doesn't exist somehow
#             return JsonResponse({'error': 'Problem sorting'}, status=200)
#     # return for invalid ajax
#     else:
#         return JsonResponse({'error': 'Invalid Ajax request'}, status=400)
