from django.contrib.auth.models import User
from django.db import models
from django.urls import reverse

from gallery.models import GalleryShift


# Create your models here.

class Comment(models.Model):
    date = models.DateTimeField(auto_now_add=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    text = models.CharField(max_length=200)
    shift = models.ForeignKey(GalleryShift, on_delete=models.CASCADE)

    def __str__(self):
        return self.text[:20]

    def get_absolute_url(self):
        return reverse('gallery:galleryShiftDetail', args=[self.shift.id])