# while loop
# num = 0

"""while (num <10): # true
    print('hello')
    num = num + 1"""


mark = input('please input score\n')

while (not(mark =='exit')):

    # pass >= 50
    if(int(mark) >= 50):
        print('passed')
    elif(int(mark) < 50 and int(mark) >= 30):
        print('keep the hard work')
    else:
        print('call parents')

    mark = input('please input score\n')
print('bye!')

# infinite loop

num = 0

while (num <10): # true
    print('hello')
    num = num + 1