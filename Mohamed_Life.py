import time

while True:
    print("\n ===================================================================")
    print("               INFORMATION PROGRAM ABOUT PROPHET                   ")
    print(" =====================================================================")
    print(" --------------------------- option meuu --------------------------")
    print("1. THE LIFE OF THE PROPHET")
    print("2. WIVES OF THE PROPHET ")
    print("3. SONS OF THE PROPHET")
    print("4. DAUGHERS OF THE PROPHET")
    print("5. MAJOR BATTLES ")
    print("6. THE PROPHET'S ATTRIBUTES ")
    print("7. SIMPLE QUIZ part-1")
    print("8. QUIZ ON BATTLE part-2")
    print("9. EXIT")
    print("-----------------------------------------------------------------------")

    choice = input("CHOOSE ONE OF THESE OPTION (1-9):")
    match choice:

        case "1":
            print("\n--- THE LIFE OF THE PROPHET ---")
            print(" born in makkah in the year of the elephant")
            print("received the first revelation at the age of 40 in the cave of hira")
            print("the migration to medina took place in (622 CE) ")
            print("established the first islamic state in medina")
            print("passed away in medina in 11 AH")
            print("-------------------------------------------------------------------")

        case "2":
            print("\n---  WIVES OF THE PROPHET ---")
            print("1. Khadega bint khuwaylid. ")
            print("2. sawda bint zam'ah.")
            print("3.aisha bint abi bakr.")
            print("4. hafsa bint omar .")
            print("5.zaynab bint khuzaymah. ")
            print("6. umm salamah.")
            print("7. zaynab bint jahsh")
            print("8. juwayriah bint al-harith. ")
            print("9. umm habibah.")
            print("10. safiyyah bint huyayy.")
            print("11. maymunah bint al- harith")
            print("\n NOTE: the prophet's son ibrahim was born to maria al-qibtiyya , who was jariya and not one of his wives.")
            print("-------------------------------------------------------------------")

        case "3":
            print("\n--- SONS OF THE PROPHET ---")
            print("1. al-qasem ")
            print("2. abdullah")
            print("3. ibrahim ")
            print("\n NOTE : all of his sons passed away during his lifetime.")
            print("---------------------------------------------------------------------")

        case "4":
            print("\n--- DAUGHERS OF THE PROPHET --- ")
            print("1. zaynab.")
            print("2. ruqayyah.")
            print("3.um kulthom .")
            print("4. fatima.")
            print("-----------------------------------------------------------------------")

        case "5":
            print("\n--- MAJOR BATTLES ---")
            print("badr (2 AH")
            print("uhud (3 AH)")
            print("al-khandaq(5 AH")
            print("khaybar(7 AH)")
            print("hunayn (8 AH)")
            print("tabuk (9 AH)")
            print("\n NOTE: these are just the major battles , there wewe many other battles that took place during his life ")
            print("-----------------------------------------------------------------------")

        case "6":
            print("\n--- THE PROPHET'S ATTRIBUTES ---")
            print("1. honesty.")
            print("2. mercy.")
            print("3. justice.")
            print("4. humility")
            print("\n NOTE : these are just a few examples , his noble qualities are countless")
            print("--------------------------------------------------------------------------")

        case "7":
            print("\n--- QUIZ TIME - part 1 --- ")
            ready = input("are you ready for the question ?! (type Yes or No)").strip().lower()
            if ready == "yes":
                print("start counting ...")
                for i in range(3, 0, -1):
                    print(i)
                    time.sleep(1)
                while True:
                    Q1_answer = input("\n who was the second wife of the prophet ?! \n please enter her name : ")
                    if Q1_answer != "sawda":
                        print('incorrect answer, try again   ')
                    else:
                        print("\n ***excellent *** \n correct answer ")
                        break
            else:
                print("okey , you can try again later ")
            print("quiz finish , we will return to the main menu .")
            print("-----------------------------------------------------------------------------")

        case "8":
            print("\n--- QUIZ OF BALLANT - part 2 --- ")
            ready = input("are you ready ?!").strip().lower()
            if ready == "yes":
                print("start counting ...")
                for i in range(3, 0, -1):
                    print(i)
                    time.sleep(1)
                while True:
                    Q2_answer = input("\n which battle involved the muslims digging a trench around medina?! \n please enter its  name : ")
                    if Q2_answer != "al-khandaq":
                        print('\n incorrect answer, remember the defensive battle name  ')
                    else:
                        print("\n ***amazing *** \n correct answer ")
                        break
            else:
                print("okey , you can try again later ")
            print("quiz finish , returning to the main menu .")
            print("-----------------------------------------------------------------------------")

        case "9":
            print("\n GOODBYE!\n thank you for using the prophet's seerah information program ...")
            break
        case _:
            print("error: invalid choice \n please enter a number from 1 to 9 ")
