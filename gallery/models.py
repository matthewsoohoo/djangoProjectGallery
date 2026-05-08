from django.contrib.auth.models import User
from django.db import models
from datetime import date
from django.urls import reverse


# Create your models here.


class GalleryShift(models.Model):
    date = models.DateField()
    sTime = models.IntegerField(default=0)
    eTime = models.IntegerField(default=0)
    employee = models.CharField(max_length=50)
    numS = models.IntegerField(default=0)
    numNS = models.IntegerField(default=0)
    sType = models.CharField(max_length=50)
    com = models.CharField(max_length=200)
    user = models.ForeignKey(User, on_delete=models.CASCADE)

    def __str__(self):
        return self.date.strftime("%B %d, %Y") + " " + str(self.sTime) + "-" + str(self.eTime)

    def get_absolute_url(self):
        return reverse('gallery:galleryShiftDetail', args=[self.id])
