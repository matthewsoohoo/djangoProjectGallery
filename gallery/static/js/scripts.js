$(document).ready(function (){

    $('button.tallyDown').click(function (){
      console.log("ahi");

  });//was going to implement but it's too close to the demo

            // allows users to delete comments
        $('button#edit_user_comment').click(function () {
        var comment_id = $(this).attr('data-comment-id');
        var ajax_url = $(this).attr('data-ajax-url');
        var username = $(this).attr('data-current-user');
        var text = $(this).siblings('comment_text').val();
        // Using the core $.ajax() method
        $.ajax({
            //Url for request
            url: ajax_url,
            //THe data to send
            data: {
                comment_id: comment_id,
                username: username
            },
            // Whether this is post or get
            type: "POST",

            // The type of data we expect back
            dataType: "json",

            headers: {'X-CSRFToken': csrftoken},

            context: this,
        })

            //Code to run if the request succeeds (is done);
            //The response is passed to the function
            .done(function (json) {
                // alert("request received successfully");
                if (json.success === 'success') {
                    //   show the comment
                    var comment_box=$(this).siblings('comment_text')
                    comment_box.text(text)
                    var successMsg = $('<p class="tally-success">Comment added</p>');
                    $(this).parent().parent().append(successMsg);
                    $(successMsg).appendTo($(this).parent()).fadeOut('slow', function () {
                        $(this).remove();
                    });
                } else {
                    alert("Error: " + json.error);
                }
            })
            //Code to run if the request fails; the raw request and
            // status code are passed to the function
            .fail(function (xhr, status, errorThrown) {
                alert("There was a problem");
                console.log("Error: " + errorThrown);
            })
            .always(function (xhr, status) {
                // alert("The request is complete");
            })

    })

        // allows users to delete comments
        $('button#delete_user_comment').click(function () {
        var comment_id = $(this).attr('data-comment-id');
        var ajax_url = $(this).attr('data-ajax-url');
        var username = $(this).attr('data-current-user');
        // Using the core $.ajax() method
        $.ajax({
            //Url for request
            url: ajax_url,
            //THe data to send
            data: {
                comment_id: comment_id,
                username: username
            },
            // Whether this is post or get
            type: "POST",

            // The type of data we expect back
            dataType: "json",

            headers: {'X-CSRFToken': csrftoken},

            context: this,
        })

            //Code to run if the request succeeds (is done);
            //The response is passed to the function
            .done(function (json) {
                // alert("request received successfully");
                if (json.success === 'success') {
                    //   show the comment
                    $(this).parent().remove();
                    var successMsg = $('<p class="tally-success">Comment added</p>');
                    $(this).parent().parent().append(successMsg);
                    $(successMsg).appendTo($(this).parent()).fadeOut('slow', function () {
                        $(this).remove();
                    });
                } else {
                    alert("Error: " + json.error);
                }
            })
            //Code to run if the request fails; the raw request and
            // status code are passed to the function
            .fail(function (xhr, status, errorThrown) {
                alert("There was a problem");
                console.log("Error: " + errorThrown);
            })
            .always(function (xhr, status) {
                // alert("The request is complete");
            })

    })


        // allow logged-in users to submit comments
    $('button#submit_user_comment').click(function(){
      var user = $(this).attr('data-user');
      var shift = $(this).attr('data-shift-id');
      var text = $('textarea#user_comment').val();
      var ajax_url  = $(this).attr('data-ajax-url');
      var delete_url = $(this).attr('data-delete-url');
      var edit_url = $(this).attr('data-edit-url');
      var profile_url = $(this).attr('data-profile-url');
      // Using the core $.ajax() method
      $.ajax({
        //Url for request
        url: ajax_url,
        //THe data to send
        data: {
            user: user,
            shift: shift,
            text: text
        },
        // Whether this is post or get
        type: "POST",

        // The type of data we expect back
        dataType: "json",

        headers: {'X-CSRFToken': csrftoken},

        context: this,
        })

      //Code to run if the request succeeds (is done);
      //The response is passed to the function
          .done(function ( json ) {
        // alert("request received successfully");
            if(json.success == 'success'){
              //   show the comment
                 var commentBox = $(".comments_list");
                 var commentId = json.comment_id
                var text = json.text
                // building the comment
                var commentBuilder = '<li class="comment"> <textarea id="comment_text">'
                    commentBuilder=commentBuilder.concat(text)
                    commentBuilder= commentBuilder.concat('</textarea><a href=')
                    commentBuilder = commentBuilder.concat(profile_url)
                    commentBuilder= commentBuilder.concat('>Submitted by: ')
                    commentBuilder= commentBuilder.concat(json.username)
                    commentBuilder=commentBuilder.concat('</a> At: ')
                    commentBuilder=commentBuilder.concat(json.date)
                    commentBuilder=commentBuilder.concat('<button id="delete_user_comment" data-current-user =')
                    commentBuilder=commentBuilder.concat(json.username)
                    commentBuilder=commentBuilder.concat(' data-comment-id = ')
                    commentBuilder=commentBuilder.concat(json.comment_id)
                    commentBuilder=commentBuilder.concat('  data-edit-url = ')
                    commentBuilder=commentBuilder.concat(edit_url)
                    commentBuilder=commentBuilder.concat('>Edit Comment</button>  <button id="delete_user_comment" data-current-user =')
                    commentBuilder=commentBuilder.concat(json.username)
                    commentBuilder=commentBuilder.concat(' data-comment-id = ')
                    commentBuilder=commentBuilder.concat(json.comment_id)
                    commentBuilder=commentBuilder.concat('  data-delete-url = ')
                    commentBuilder=commentBuilder.concat(delete_url)
                    commentBuilder=commentBuilder.concat('>Delete Comment</button>')
                    commentBuilder=commentBuilder.concat('</li>')
                 // displaying the comment
                 newComment = $(commentBuilder)
                commentBox.prepend(newComment)
              var successMsg = $('<p class="tally-success">Comment added</p>');
              $(this).parent().append(successMsg);
              $(successMsg).appendTo($(this).parent()).fadeOut('slow', function (){
                $(this).remove();
              });
            }
            else {
              alert("Error: " + json.error);
            }
      })
          //Code to run if the request fails; the raw request and
          // status code are passed to the function
          .fail(function ( xhr, status, errorThrown){
            alert("There was a problem");
            console.log("Error: "+ errorThrown);
          })
          .always(function (xhr, status){
            // alert("The request is complete");
          })

    })


    // allow admin users to change a users role
    $('button.change-role').click(function(){
      var user = $(this).attr('data-user');
      console.log(user)
      var ajax_url  = $(this).attr('data-ajax-url');
      // Using the core $.ajax() method
      $.ajax({
        //Url for request
        url: ajax_url,
        //THe data to send
        data: {
            user: user,
        },
        // Whether this is post or get
        type: "POST",

        // The type of data we expect back
        dataType: "json",

        headers: {'X-CSRFToken': csrftoken},

        context: this,
        })

      //Code to run if the request succeeds (is done);
      //The response is passed to the function
          .done(function ( json ) {
        // alert("request received successfully");
            if(json.success == 'success'){
              //   grab the employee info div and replace the name
              //let the user know the shift was taken
                 var role= $(this).siblings('div#role');
                 var newRole = json.role
                $(role).text(newRole);
              var successMsg = $('<p class="tally-success">Role changed</p>');
              $(this).parent().append(successMsg);
              $(successMsg).appendTo($(this).parent()).fadeOut('slow', function (){
                $(this).remove();
              });
            }
            else {
              alert("Error: " + json.error);
            }
      })
          //Code to run if the request fails; the raw request and
          // status code are passed to the function
          .fail(function ( xhr, status, errorThrown){
            alert("There was a problem");
            console.log("Error: "+ errorThrown);
          })
          .always(function (xhr, status){
            // alert("The request is complete");
          })

    })


    // allow non admin users to change a shift to their name
    $('button.takeShift').click(function(){
      var shift_id = $(this).attr('data-shift-id');
      var user = $(this).attr('data-user');
      var ajax_url  = $(this).attr('data-ajax-url');
      // Using the core $.ajax() method
      $.ajax({
        //Url for request
        url: ajax_url,
        //THe data to send
        data: {
            shift_id: shift_id,
            user: user,
        },
        // Whether this is post or get
        type: "POST",

        // The type of data we expect back
        dataType: "json",

        headers: {'X-CSRFToken': csrftoken},

        context: this,
        })

      //Code to run if the request succeeds (is done);
      //The response is passed to the function
          .done(function ( json ) {
        // alert("request received successfully");
            if(json.success == 'success'){
              //   grab the employee info div and replace the name
              var employee= $(this).siblings('div#employee');
              var newEmployee = json.employee;
              $(employee).text("Employee: " + newEmployee);
              //let the user know the shift was taken
              var successMsg = $('<p class="tally-success">Shift Taken</p>');
              $(this).parent().append(successMsg);
              $(successMsg).appendTo($(this).parent()).fadeOut('slow', function (){
                $(this).remove(); 
              });
            }
            else {
              alert("Error: " + json.error);
            }
      })
          //Code to run if the request fails; the raw request and
          // status code are passed to the function
          .fail(function ( xhr, status, errorThrown){
            alert("There was a problem");
            console.log("Error: "+ errorThrown);
          })
          .always(function (xhr, status){
            // alert("The request is complete");
          })

    })

    //increases the tally
    $('button.tallyUp').click(function (){
      var shift_id = $(this).attr('data-shift-id');
      var tally_type = $(this).attr('data-tally-type');
      var ajax_url  = $(this).attr('data-ajax-url');
      // Using the core $.ajax() method
      $.ajax({
        //Url for request
        url: ajax_url,
        //THe data to send
        data: {
            shift_id: shift_id,
            tally_type: tally_type,
        },
        // Whether this is post or get
        type: "POST",

        // The type of data we expect back
        dataType: "json",

        headers: {'X-CSRFToken': csrftoken},

        context: this,
        })

      //Code to run if the request succeeds (is done);
      //The response is passed to the function
          .done(function ( json ) {
        // alert("request received successfully");
            if(json.success == 'success'){
              var infoBox= $(this).siblings('div.patronCount');
              var newTally = json.tally;
              $(infoBox).text(newTally);
              var successMsg = $('<p class="tally-success">Tally Counted</p>');
              $(this).parent().append(successMsg);
              $(successMsg).appendTo($(this).parent()).fadeOut('slow', function (){
                $(this).remove();
              });
            }
            else {
              alert("Error: " + json.error);
            }
      })
          //Code to run if the request fails; the raw request and
          // status code are passed to the function
          .fail(function ( xhr, status, errorThrown){
            alert("There was a problem");
            console.log("Error: "+ errorThrown);
          })
          .always(function (xhr, status){
            // alert("The request is complete");
          })
  }); /*Implemented it but realized I needed something more different than demo*/

  //   //increases the tally
  //   $('button.sort-list').click(function (){
  //     var sort_type = $(this).attr('data-sort-type');
  //     var ajax_url  = $(this).attr('data-ajax-url');
  //     // Using the core $.ajax() method
  //     $.ajax({
  //       //Url for request
  //       url: ajax_url,
  //       //THe data to send
  //       data: {
  //           sort_type: sort_type,
  //       },
  //       // Whether this is post or get
  //       type: "GET",
  //
  //       // The type of data we expect back
  //       dataType: "json",
  //
  //       context: this,
  //       })
  //
  //     //Code to run if the request succeeds (is done);
  //     //The response is passed to the function
  //         .done(function ( json ) {
  //       // alert("request received successfully");
  //           if(json.success == 'success'){
  //               var galleryShiftList= json.galleryShifts
  //               var infoBox= $(this).siblings('div.patronCount');
  //               var newTally = json.tally;
  //               $(infoBox).text(newTally);
  //               var successMsg = $('<p class="tally-success">Tally Counted</p>');
  //               $(this).parent().append(successMsg);
  //               $(successMsg).appendTo($(this).parent()).fadeOut('slow', function (){
  //                   $(this).remove();
  //             });
  //           }
  //           else {
  //             alert("Error: " + json.error);
  //           }
  //     })
  //         //Code to run if the request fails; the raw request and
  //         // status code are passed to the function
  //         .fail(function ( xhr, status, errorThrown){
  //           alert("There was a problem");
  //           console.log("Error: "+ errorThrown);
  //         })
  //         .always(function (xhr, status){
  //           // alert("The request is complete");
  //         })
  // }); /*Wanted to do ajax for updating the list but it's too hard*/


//confirms delete
  $('input.deleteShift').click(function (){
       return window.confirm("Do you really want to delete?")
  })


//     form validation
    $('input.editProfile').click(function (){
        let art_outreach = document.getElementById('art_outreach')
        let errorCheck = false;
        let reception =document.getElementById('reception')
        console.log(art_outreach)
        if(art_outreach.checked==false && reception.checked==false){
            $(art_outreach).parent().css('color', 'red')
            $(reception).parent().css('color', 'red')
            var errorMessage = $('<p id = "errorMessage">Items in red need to be fixed</p>')
        var commentBox = $(this).parent();
          $(errorMessage).appendTo($(commentBox)).fadeOut(5000, function () {
              $(this).remove();
          });
           return window.confirm("Form is not filled out correctly. Items in red need to be fixed. Please click cancel")
        }
        else{
             $(art_outreach).css('color', 'black')
            $(reception).css('color', 'black')
        }
    })



//form validation
    $('div.addEditButtons input.editShift').click(function (){
        //no validation for date because has to be a date and
        // I want people to be able to make shifts for any date
      let sTime = document.getElementById('startTime');
      let sTimeValue =  sTime.value;
      let eTime = document.getElementById('endTime');
      let eTimeValue =  eTime.value;
      let employee = document.getElementById('employee');
      let employeeValue =  employee.value;
      let students = document.getElementById('students');
      let studentsValue =  students.value;
      let nonStudents = document.getElementById('nonStudents');
      let nonStudentsValue =  nonStudents.value;
      let type = document.getElementById('type');
      let typeValue =  type.value;
      let errorCheck = false;

      if(sTimeValue<13 && sTimeValue>0){
        $(sTime).parent().css('color', 'black');
      }else{
        $(sTime).parent().css('color', 'red');
        errorCheck = true;
      }//makes sure the times are vaild

      if(eTimeValue<25 && eTimeValue>0){
        $(eTime).parent().css('color', 'black');
      }else{
        $(eTime).parent().css('color', 'red');
        errorCheck = true;
      }//makes sure the times are vaild

      if(employeeValue == "Jack" || employeeValue == "Bill" || employeeValue == "Zelda"
      || employeeValue == "Kaladin"){
        $(employee).parent().css('color', 'black');
      }else{
        $(employee).parent().css('color', 'red');
        errorCheck = true;
      }//makes sure the employee actually exists will
        // probably update to grab from the database later when users are actually in the database

      if(studentsValue>=0){
        $(students).parent().css('color', 'black');
      }else{
        $(students).parent().css('color', 'red');
        errorCheck = true;
      }//makes sure there are no negative counts

      if(nonStudentsValue>=0){
        $(nonStudents).parent().css('color', 'black');
      }else{
        $(nonStudents).parent().css('color', 'red');
        errorCheck = true;
      }//makes sure there are no negative counts

      if(typeValue === "Gallery" || typeValue === "Outreach" || typeValue === "SEEDS" || typeValue === "Watercolor"){
        $(type).parent().css('color', 'black');
      }else{
        $(type).parent().css('color', 'red');
        errorCheck = true;
      }//makes sure the type is vaild will update to non-hardcoded somehow maybe database shenanigans

        //error message when something is wrong
      var errorMessage = $('<p id = "errorMessage">Items in red need to be fixed</p>')
      var commentBox = $(this).parent().siblings('div#inputs').children('p.input-info');
      if(errorCheck){
        $(errorMessage).appendTo($(commentBox)).fadeOut(5000,function (){
          $(this).remove();
      });
      }
  });//form validation for save editing shift

  $('div#chatContainer button#post').click(function (){
    var commentBox = $(this).prev();
    var userInput = document.getElementById('userInput');
    var newPost = $('<p class = "newPost"> </p>')
    newPost.text(userInput.value);
    $(newPost).prependTo(commentBox);
  });//adds new posts to chat section


    checkQueryString();
    //used to make sure edits to a shift are vaild
});

    function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            // Does this cookie string begin with the name we want?
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

const csrftoken = getCookie('csrftoken');


function checkQueryString(){
  var queryString = window.location.search;
  console.log(queryString);
  var urlParams = new URLSearchParams(queryString);
  if (urlParams.has('searchList')){
    var keyword = urlParams.get("searchList");
    if (keyword === 'gallery'){
        window.alert("you searched for gallery");
    }else {
      window.alert("you didn't search for gallery");
    }
  }
}//search function


