name = "ankit"
marks = [85,90,78,92]

total = sum(marks)

average = total / len(marks)

print(average);


if(average >= 90):
    grade = "A"
    status = "pass"

elif(average >= 80):
    grade = "B"
    status = "pass"

elif(average >= 70):
    grade = "C"
    status = "pass"

elif(average >= 60):
    grade = "D"
    status = "pass"

else:
    grade = "F"
    status = "Fail"

print(grade,status);




# Final Solution :-


n = int(input())

for i in range(n):
    data = input().split()

    name = data[0]
    k = int(data[1])

    marks = list(map(int, data[2:]))


    if k > 0:

     total = sum(marks)
     average = total/len(marks)

     if(average >= 90):
      grade = "A"
      status = "pass"

     elif(average >= 80):
      grade = "B"
      status = "pass"

     elif(average >= 70):
      grade = "C"
      status = "pass"

     elif(average >= 60):
      grade = "D"
      status = "pass"

     else:
      grade = "F"
      status = "Fail"

     print(f"{name} {average:.2f} {grade} {status}")

    else:
     print(f"{name} NAN NAN NAN NAN Incomplete")