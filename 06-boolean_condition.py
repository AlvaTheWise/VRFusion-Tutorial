#boolean
#print(1==1)
#print(1>5)

# comparison operators
# == equal
# != not equal
# > larger
# < smaller
# >=
# <=

# if else
mark = input('please provide the score')
print(type(mark))

intMark = int(mark)

# passing score >= 50
if(intMark >= 50):
    print('passed')
    print('yes')
elif(intMark < 50 and intMark >= 30):
    print('failed but keep the hard work')
else:
    print('failed')
    print('oh no, parents need to pay attention')

# logical operators
# and
# or
# not

# if(attendClass == False or intMark < 30):
    print('ask parents to come')

# if(not(loggedIn))