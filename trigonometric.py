



# TRIGONOMIETRIC SINE TABLE
# =========================
# 
# This program tabulates the trigonometric sine of angles from 0 to 90 degrees
# in steps of 5 degrees
#
# Date : 11th November 2026

import math

print("TABLE OF SINE")
print ("-------------")
print("ANGLE  SINE")

for angle in range(0, 95, 5):
    r = math.radians(angle)
    s = math.sin(r)
    print("%d      %.3f" %(angle, s))

print("End of Program")

