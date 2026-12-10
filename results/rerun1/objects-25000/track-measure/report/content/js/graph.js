/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 31.0, "minX": 0.0, "maxY": 1435.0, "series": [{"data": [[0.0, 31.0], [0.1, 50.0], [0.2, 60.0], [0.3, 66.0], [0.4, 74.0], [0.5, 81.0], [0.6, 85.0], [0.7, 90.0], [0.8, 97.0], [0.9, 102.0], [1.0, 110.0], [1.1, 117.0], [1.2, 123.0], [1.3, 129.0], [1.4, 134.0], [1.5, 143.0], [1.6, 148.0], [1.7, 155.0], [1.8, 162.0], [1.9, 170.0], [2.0, 176.0], [2.1, 181.0], [2.2, 195.0], [2.3, 217.0], [2.4, 230.0], [2.5, 239.0], [2.6, 243.0], [2.7, 247.0], [2.8, 251.0], [2.9, 254.0], [3.0, 259.0], [3.1, 262.0], [3.2, 267.0], [3.3, 271.0], [3.4, 278.0], [3.5, 281.0], [3.6, 286.0], [3.7, 291.0], [3.8, 294.0], [3.9, 300.0], [4.0, 304.0], [4.1, 309.0], [4.2, 311.0], [4.3, 313.0], [4.4, 315.0], [4.5, 316.0], [4.6, 317.0], [4.7, 318.0], [4.8, 319.0], [4.9, 320.0], [5.0, 322.0], [5.1, 323.0], [5.2, 324.0], [5.3, 325.0], [5.4, 326.0], [5.5, 326.0], [5.6, 327.0], [5.7, 328.0], [5.8, 328.0], [5.9, 329.0], [6.0, 330.0], [6.1, 330.0], [6.2, 331.0], [6.3, 332.0], [6.4, 333.0], [6.5, 333.0], [6.6, 334.0], [6.7, 334.0], [6.8, 335.0], [6.9, 336.0], [7.0, 336.0], [7.1, 337.0], [7.2, 337.0], [7.3, 338.0], [7.4, 338.0], [7.5, 339.0], [7.6, 339.0], [7.7, 339.0], [7.8, 340.0], [7.9, 340.0], [8.0, 341.0], [8.1, 341.0], [8.2, 341.0], [8.3, 342.0], [8.4, 342.0], [8.5, 342.0], [8.6, 343.0], [8.7, 343.0], [8.8, 344.0], [8.9, 344.0], [9.0, 345.0], [9.1, 345.0], [9.2, 345.0], [9.3, 346.0], [9.4, 346.0], [9.5, 346.0], [9.6, 346.0], [9.7, 347.0], [9.8, 347.0], [9.9, 347.0], [10.0, 348.0], [10.1, 348.0], [10.2, 348.0], [10.3, 349.0], [10.4, 349.0], [10.5, 349.0], [10.6, 350.0], [10.7, 350.0], [10.8, 351.0], [10.9, 351.0], [11.0, 351.0], [11.1, 351.0], [11.2, 352.0], [11.3, 352.0], [11.4, 352.0], [11.5, 352.0], [11.6, 353.0], [11.7, 353.0], [11.8, 353.0], [11.9, 354.0], [12.0, 354.0], [12.1, 354.0], [12.2, 354.0], [12.3, 355.0], [12.4, 355.0], [12.5, 355.0], [12.6, 356.0], [12.7, 356.0], [12.8, 356.0], [12.9, 356.0], [13.0, 357.0], [13.1, 357.0], [13.2, 357.0], [13.3, 358.0], [13.4, 358.0], [13.5, 358.0], [13.6, 358.0], [13.7, 359.0], [13.8, 359.0], [13.9, 359.0], [14.0, 359.0], [14.1, 360.0], [14.2, 360.0], [14.3, 360.0], [14.4, 360.0], [14.5, 361.0], [14.6, 361.0], [14.7, 361.0], [14.8, 361.0], [14.9, 362.0], [15.0, 362.0], [15.1, 362.0], [15.2, 362.0], [15.3, 362.0], [15.4, 363.0], [15.5, 363.0], [15.6, 363.0], [15.7, 363.0], [15.8, 364.0], [15.9, 364.0], [16.0, 364.0], [16.1, 364.0], [16.2, 364.0], [16.3, 365.0], [16.4, 365.0], [16.5, 365.0], [16.6, 365.0], [16.7, 366.0], [16.8, 366.0], [16.9, 366.0], [17.0, 367.0], [17.1, 367.0], [17.2, 367.0], [17.3, 367.0], [17.4, 367.0], [17.5, 368.0], [17.6, 368.0], [17.7, 368.0], [17.8, 369.0], [17.9, 369.0], [18.0, 369.0], [18.1, 369.0], [18.2, 370.0], [18.3, 370.0], [18.4, 370.0], [18.5, 370.0], [18.6, 370.0], [18.7, 371.0], [18.8, 371.0], [18.9, 371.0], [19.0, 371.0], [19.1, 372.0], [19.2, 372.0], [19.3, 372.0], [19.4, 372.0], [19.5, 372.0], [19.6, 373.0], [19.7, 373.0], [19.8, 373.0], [19.9, 373.0], [20.0, 373.0], [20.1, 374.0], [20.2, 374.0], [20.3, 374.0], [20.4, 374.0], [20.5, 374.0], [20.6, 374.0], [20.7, 375.0], [20.8, 375.0], [20.9, 375.0], [21.0, 375.0], [21.1, 376.0], [21.2, 376.0], [21.3, 376.0], [21.4, 376.0], [21.5, 376.0], [21.6, 377.0], [21.7, 377.0], [21.8, 377.0], [21.9, 377.0], [22.0, 377.0], [22.1, 378.0], [22.2, 378.0], [22.3, 378.0], [22.4, 378.0], [22.5, 379.0], [22.6, 379.0], [22.7, 379.0], [22.8, 379.0], [22.9, 379.0], [23.0, 379.0], [23.1, 380.0], [23.2, 380.0], [23.3, 380.0], [23.4, 380.0], [23.5, 381.0], [23.6, 381.0], [23.7, 381.0], [23.8, 381.0], [23.9, 381.0], [24.0, 382.0], [24.1, 382.0], [24.2, 382.0], [24.3, 382.0], [24.4, 382.0], [24.5, 383.0], [24.6, 383.0], [24.7, 383.0], [24.8, 383.0], [24.9, 383.0], [25.0, 384.0], [25.1, 384.0], [25.2, 384.0], [25.3, 384.0], [25.4, 384.0], [25.5, 385.0], [25.6, 385.0], [25.7, 385.0], [25.8, 385.0], [25.9, 386.0], [26.0, 386.0], [26.1, 386.0], [26.2, 386.0], [26.3, 386.0], [26.4, 386.0], [26.5, 387.0], [26.6, 387.0], [26.7, 387.0], [26.8, 387.0], [26.9, 387.0], [27.0, 387.0], [27.1, 388.0], [27.2, 388.0], [27.3, 388.0], [27.4, 388.0], [27.5, 388.0], [27.6, 388.0], [27.7, 389.0], [27.8, 389.0], [27.9, 389.0], [28.0, 389.0], [28.1, 389.0], [28.2, 389.0], [28.3, 390.0], [28.4, 390.0], [28.5, 390.0], [28.6, 390.0], [28.7, 390.0], [28.8, 391.0], [28.9, 391.0], [29.0, 391.0], [29.1, 391.0], [29.2, 391.0], [29.3, 391.0], [29.4, 392.0], [29.5, 392.0], [29.6, 392.0], [29.7, 392.0], [29.8, 392.0], [29.9, 393.0], [30.0, 393.0], [30.1, 393.0], [30.2, 393.0], [30.3, 393.0], [30.4, 394.0], [30.5, 394.0], [30.6, 394.0], [30.7, 394.0], [30.8, 394.0], [30.9, 395.0], [31.0, 395.0], [31.1, 395.0], [31.2, 395.0], [31.3, 395.0], [31.4, 395.0], [31.5, 396.0], [31.6, 396.0], [31.7, 396.0], [31.8, 396.0], [31.9, 397.0], [32.0, 397.0], [32.1, 397.0], [32.2, 397.0], [32.3, 398.0], [32.4, 398.0], [32.5, 398.0], [32.6, 398.0], [32.7, 398.0], [32.8, 398.0], [32.9, 399.0], [33.0, 399.0], [33.1, 399.0], [33.2, 399.0], [33.3, 399.0], [33.4, 399.0], [33.5, 400.0], [33.6, 400.0], [33.7, 400.0], [33.8, 400.0], [33.9, 401.0], [34.0, 401.0], [34.1, 401.0], [34.2, 401.0], [34.3, 401.0], [34.4, 402.0], [34.5, 402.0], [34.6, 402.0], [34.7, 403.0], [34.8, 403.0], [34.9, 403.0], [35.0, 403.0], [35.1, 403.0], [35.2, 404.0], [35.3, 404.0], [35.4, 404.0], [35.5, 404.0], [35.6, 404.0], [35.7, 405.0], [35.8, 405.0], [35.9, 405.0], [36.0, 405.0], [36.1, 405.0], [36.2, 406.0], [36.3, 406.0], [36.4, 406.0], [36.5, 406.0], [36.6, 406.0], [36.7, 407.0], [36.8, 407.0], [36.9, 407.0], [37.0, 408.0], [37.1, 408.0], [37.2, 408.0], [37.3, 408.0], [37.4, 408.0], [37.5, 409.0], [37.6, 409.0], [37.7, 409.0], [37.8, 410.0], [37.9, 410.0], [38.0, 410.0], [38.1, 411.0], [38.2, 411.0], [38.3, 411.0], [38.4, 411.0], [38.5, 412.0], [38.6, 412.0], [38.7, 412.0], [38.8, 412.0], [38.9, 413.0], [39.0, 413.0], [39.1, 413.0], [39.2, 413.0], [39.3, 414.0], [39.4, 414.0], [39.5, 414.0], [39.6, 414.0], [39.7, 415.0], [39.8, 415.0], [39.9, 415.0], [40.0, 415.0], [40.1, 416.0], [40.2, 416.0], [40.3, 416.0], [40.4, 416.0], [40.5, 417.0], [40.6, 417.0], [40.7, 417.0], [40.8, 417.0], [40.9, 418.0], [41.0, 418.0], [41.1, 418.0], [41.2, 418.0], [41.3, 419.0], [41.4, 419.0], [41.5, 419.0], [41.6, 420.0], [41.7, 420.0], [41.8, 420.0], [41.9, 420.0], [42.0, 421.0], [42.1, 421.0], [42.2, 422.0], [42.3, 422.0], [42.4, 422.0], [42.5, 423.0], [42.6, 423.0], [42.7, 423.0], [42.8, 424.0], [42.9, 424.0], [43.0, 425.0], [43.1, 425.0], [43.2, 426.0], [43.3, 426.0], [43.4, 427.0], [43.5, 427.0], [43.6, 427.0], [43.7, 428.0], [43.8, 428.0], [43.9, 428.0], [44.0, 429.0], [44.1, 429.0], [44.2, 429.0], [44.3, 430.0], [44.4, 430.0], [44.5, 431.0], [44.6, 431.0], [44.7, 432.0], [44.8, 432.0], [44.9, 432.0], [45.0, 433.0], [45.1, 433.0], [45.2, 434.0], [45.3, 434.0], [45.4, 435.0], [45.5, 435.0], [45.6, 436.0], [45.7, 436.0], [45.8, 436.0], [45.9, 437.0], [46.0, 437.0], [46.1, 438.0], [46.2, 439.0], [46.3, 439.0], [46.4, 439.0], [46.5, 439.0], [46.6, 440.0], [46.7, 440.0], [46.8, 441.0], [46.9, 441.0], [47.0, 441.0], [47.1, 442.0], [47.2, 442.0], [47.3, 443.0], [47.4, 443.0], [47.5, 444.0], [47.6, 444.0], [47.7, 445.0], [47.8, 445.0], [47.9, 446.0], [48.0, 446.0], [48.1, 447.0], [48.2, 447.0], [48.3, 447.0], [48.4, 448.0], [48.5, 448.0], [48.6, 448.0], [48.7, 449.0], [48.8, 449.0], [48.9, 450.0], [49.0, 450.0], [49.1, 450.0], [49.2, 451.0], [49.3, 451.0], [49.4, 452.0], [49.5, 452.0], [49.6, 453.0], [49.7, 453.0], [49.8, 454.0], [49.9, 454.0], [50.0, 455.0], [50.1, 455.0], [50.2, 456.0], [50.3, 456.0], [50.4, 457.0], [50.5, 457.0], [50.6, 458.0], [50.7, 458.0], [50.8, 459.0], [50.9, 459.0], [51.0, 460.0], [51.1, 460.0], [51.2, 461.0], [51.3, 461.0], [51.4, 462.0], [51.5, 462.0], [51.6, 463.0], [51.7, 464.0], [51.8, 464.0], [51.9, 464.0], [52.0, 465.0], [52.1, 466.0], [52.2, 466.0], [52.3, 467.0], [52.4, 467.0], [52.5, 468.0], [52.6, 468.0], [52.7, 469.0], [52.8, 469.0], [52.9, 469.0], [53.0, 470.0], [53.1, 470.0], [53.2, 471.0], [53.3, 471.0], [53.4, 472.0], [53.5, 472.0], [53.6, 473.0], [53.7, 473.0], [53.8, 474.0], [53.9, 474.0], [54.0, 475.0], [54.1, 476.0], [54.2, 477.0], [54.3, 477.0], [54.4, 477.0], [54.5, 478.0], [54.6, 478.0], [54.7, 479.0], [54.8, 479.0], [54.9, 479.0], [55.0, 480.0], [55.1, 480.0], [55.2, 481.0], [55.3, 481.0], [55.4, 481.0], [55.5, 482.0], [55.6, 482.0], [55.7, 482.0], [55.8, 483.0], [55.9, 483.0], [56.0, 484.0], [56.1, 484.0], [56.2, 484.0], [56.3, 485.0], [56.4, 485.0], [56.5, 486.0], [56.6, 486.0], [56.7, 486.0], [56.8, 487.0], [56.9, 487.0], [57.0, 488.0], [57.1, 488.0], [57.2, 488.0], [57.3, 489.0], [57.4, 489.0], [57.5, 490.0], [57.6, 490.0], [57.7, 490.0], [57.8, 491.0], [57.9, 491.0], [58.0, 492.0], [58.1, 492.0], [58.2, 493.0], [58.3, 493.0], [58.4, 494.0], [58.5, 494.0], [58.6, 495.0], [58.7, 495.0], [58.8, 495.0], [58.9, 496.0], [59.0, 496.0], [59.1, 496.0], [59.2, 497.0], [59.3, 497.0], [59.4, 497.0], [59.5, 498.0], [59.6, 498.0], [59.7, 498.0], [59.8, 499.0], [59.9, 499.0], [60.0, 500.0], [60.1, 500.0], [60.2, 500.0], [60.3, 501.0], [60.4, 502.0], [60.5, 502.0], [60.6, 502.0], [60.7, 503.0], [60.8, 503.0], [60.9, 504.0], [61.0, 505.0], [61.1, 505.0], [61.2, 505.0], [61.3, 505.0], [61.4, 506.0], [61.5, 506.0], [61.6, 506.0], [61.7, 507.0], [61.8, 507.0], [61.9, 508.0], [62.0, 508.0], [62.1, 508.0], [62.2, 509.0], [62.3, 509.0], [62.4, 510.0], [62.5, 510.0], [62.6, 510.0], [62.7, 510.0], [62.8, 511.0], [62.9, 511.0], [63.0, 512.0], [63.1, 512.0], [63.2, 512.0], [63.3, 513.0], [63.4, 513.0], [63.5, 514.0], [63.6, 515.0], [63.7, 515.0], [63.8, 516.0], [63.9, 516.0], [64.0, 517.0], [64.1, 517.0], [64.2, 518.0], [64.3, 518.0], [64.4, 518.0], [64.5, 519.0], [64.6, 519.0], [64.7, 520.0], [64.8, 520.0], [64.9, 521.0], [65.0, 521.0], [65.1, 521.0], [65.2, 522.0], [65.3, 522.0], [65.4, 522.0], [65.5, 523.0], [65.6, 523.0], [65.7, 523.0], [65.8, 523.0], [65.9, 524.0], [66.0, 524.0], [66.1, 525.0], [66.2, 525.0], [66.3, 526.0], [66.4, 526.0], [66.5, 526.0], [66.6, 527.0], [66.7, 527.0], [66.8, 527.0], [66.9, 528.0], [67.0, 528.0], [67.1, 529.0], [67.2, 529.0], [67.3, 530.0], [67.4, 531.0], [67.5, 531.0], [67.6, 531.0], [67.7, 532.0], [67.8, 532.0], [67.9, 533.0], [68.0, 533.0], [68.1, 534.0], [68.2, 535.0], [68.3, 535.0], [68.4, 535.0], [68.5, 536.0], [68.6, 537.0], [68.7, 538.0], [68.8, 538.0], [68.9, 539.0], [69.0, 539.0], [69.1, 540.0], [69.2, 540.0], [69.3, 541.0], [69.4, 541.0], [69.5, 542.0], [69.6, 542.0], [69.7, 543.0], [69.8, 543.0], [69.9, 544.0], [70.0, 544.0], [70.1, 545.0], [70.2, 545.0], [70.3, 546.0], [70.4, 546.0], [70.5, 547.0], [70.6, 547.0], [70.7, 548.0], [70.8, 548.0], [70.9, 549.0], [71.0, 549.0], [71.1, 550.0], [71.2, 550.0], [71.3, 551.0], [71.4, 551.0], [71.5, 551.0], [71.6, 552.0], [71.7, 553.0], [71.8, 553.0], [71.9, 553.0], [72.0, 554.0], [72.1, 554.0], [72.2, 555.0], [72.3, 555.0], [72.4, 556.0], [72.5, 557.0], [72.6, 558.0], [72.7, 558.0], [72.8, 559.0], [72.9, 559.0], [73.0, 560.0], [73.1, 560.0], [73.2, 561.0], [73.3, 562.0], [73.4, 563.0], [73.5, 563.0], [73.6, 564.0], [73.7, 565.0], [73.8, 565.0], [73.9, 566.0], [74.0, 567.0], [74.1, 568.0], [74.2, 569.0], [74.3, 570.0], [74.4, 570.0], [74.5, 571.0], [74.6, 571.0], [74.7, 572.0], [74.8, 573.0], [74.9, 573.0], [75.0, 574.0], [75.1, 575.0], [75.2, 575.0], [75.3, 577.0], [75.4, 577.0], [75.5, 578.0], [75.6, 579.0], [75.7, 579.0], [75.8, 580.0], [75.9, 581.0], [76.0, 582.0], [76.1, 582.0], [76.2, 584.0], [76.3, 585.0], [76.4, 586.0], [76.5, 587.0], [76.6, 587.0], [76.7, 588.0], [76.8, 588.0], [76.9, 590.0], [77.0, 591.0], [77.1, 591.0], [77.2, 592.0], [77.3, 593.0], [77.4, 593.0], [77.5, 594.0], [77.6, 595.0], [77.7, 596.0], [77.8, 596.0], [77.9, 597.0], [78.0, 598.0], [78.1, 598.0], [78.2, 599.0], [78.3, 600.0], [78.4, 601.0], [78.5, 601.0], [78.6, 602.0], [78.7, 603.0], [78.8, 604.0], [78.9, 605.0], [79.0, 605.0], [79.1, 606.0], [79.2, 607.0], [79.3, 608.0], [79.4, 608.0], [79.5, 609.0], [79.6, 610.0], [79.7, 611.0], [79.8, 612.0], [79.9, 612.0], [80.0, 613.0], [80.1, 614.0], [80.2, 615.0], [80.3, 616.0], [80.4, 617.0], [80.5, 618.0], [80.6, 618.0], [80.7, 619.0], [80.8, 620.0], [80.9, 621.0], [81.0, 622.0], [81.1, 623.0], [81.2, 624.0], [81.3, 625.0], [81.4, 626.0], [81.5, 626.0], [81.6, 627.0], [81.7, 628.0], [81.8, 629.0], [81.9, 630.0], [82.0, 631.0], [82.1, 631.0], [82.2, 632.0], [82.3, 633.0], [82.4, 634.0], [82.5, 635.0], [82.6, 636.0], [82.7, 636.0], [82.8, 637.0], [82.9, 638.0], [83.0, 639.0], [83.1, 640.0], [83.2, 642.0], [83.3, 642.0], [83.4, 643.0], [83.5, 644.0], [83.6, 645.0], [83.7, 647.0], [83.8, 648.0], [83.9, 649.0], [84.0, 651.0], [84.1, 651.0], [84.2, 652.0], [84.3, 653.0], [84.4, 654.0], [84.5, 655.0], [84.6, 655.0], [84.7, 656.0], [84.8, 657.0], [84.9, 658.0], [85.0, 659.0], [85.1, 659.0], [85.2, 660.0], [85.3, 661.0], [85.4, 661.0], [85.5, 662.0], [85.6, 663.0], [85.7, 664.0], [85.8, 665.0], [85.9, 666.0], [86.0, 667.0], [86.1, 668.0], [86.2, 669.0], [86.3, 670.0], [86.4, 671.0], [86.5, 672.0], [86.6, 674.0], [86.7, 675.0], [86.8, 676.0], [86.9, 677.0], [87.0, 678.0], [87.1, 679.0], [87.2, 681.0], [87.3, 683.0], [87.4, 685.0], [87.5, 686.0], [87.6, 687.0], [87.7, 688.0], [87.8, 689.0], [87.9, 689.0], [88.0, 690.0], [88.1, 691.0], [88.2, 692.0], [88.3, 693.0], [88.4, 695.0], [88.5, 696.0], [88.6, 697.0], [88.7, 699.0], [88.8, 700.0], [88.9, 701.0], [89.0, 703.0], [89.1, 704.0], [89.2, 705.0], [89.3, 706.0], [89.4, 707.0], [89.5, 708.0], [89.6, 710.0], [89.7, 711.0], [89.8, 712.0], [89.9, 713.0], [90.0, 715.0], [90.1, 716.0], [90.2, 718.0], [90.3, 720.0], [90.4, 722.0], [90.5, 724.0], [90.6, 727.0], [90.7, 729.0], [90.8, 730.0], [90.9, 733.0], [91.0, 735.0], [91.1, 737.0], [91.2, 740.0], [91.3, 741.0], [91.4, 744.0], [91.5, 745.0], [91.6, 747.0], [91.7, 748.0], [91.8, 749.0], [91.9, 751.0], [92.0, 753.0], [92.1, 755.0], [92.2, 756.0], [92.3, 756.0], [92.4, 758.0], [92.5, 759.0], [92.6, 760.0], [92.7, 761.0], [92.8, 764.0], [92.9, 767.0], [93.0, 770.0], [93.1, 770.0], [93.2, 772.0], [93.3, 774.0], [93.4, 776.0], [93.5, 778.0], [93.6, 781.0], [93.7, 783.0], [93.8, 787.0], [93.9, 789.0], [94.0, 792.0], [94.1, 794.0], [94.2, 797.0], [94.3, 800.0], [94.4, 803.0], [94.5, 805.0], [94.6, 806.0], [94.7, 810.0], [94.8, 812.0], [94.9, 814.0], [95.0, 816.0], [95.1, 819.0], [95.2, 822.0], [95.3, 824.0], [95.4, 825.0], [95.5, 828.0], [95.6, 830.0], [95.7, 832.0], [95.8, 834.0], [95.9, 836.0], [96.0, 838.0], [96.1, 840.0], [96.2, 842.0], [96.3, 846.0], [96.4, 848.0], [96.5, 850.0], [96.6, 852.0], [96.7, 854.0], [96.8, 856.0], [96.9, 858.0], [97.0, 860.0], [97.1, 862.0], [97.2, 865.0], [97.3, 868.0], [97.4, 870.0], [97.5, 873.0], [97.6, 878.0], [97.7, 881.0], [97.8, 885.0], [97.9, 890.0], [98.0, 891.0], [98.1, 893.0], [98.2, 896.0], [98.3, 898.0], [98.4, 900.0], [98.5, 903.0], [98.6, 907.0], [98.7, 913.0], [98.8, 914.0], [98.9, 918.0], [99.0, 927.0], [99.1, 932.0], [99.2, 934.0], [99.3, 949.0], [99.4, 963.0], [99.5, 980.0], [99.6, 1008.0], [99.7, 1012.0], [99.8, 1039.0], [99.9, 1072.0], [100.0, 1435.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 3460.0, "series": [{"data": [[0.0, 100.0], [600.0, 1234.0], [700.0, 645.0], [200.0, 192.0], [800.0, 481.0], [900.0, 137.0], [1000.0, 48.0], [1100.0, 1.0], [300.0, 3460.0], [1400.0, 2.0], [400.0, 3102.0], [100.0, 163.0], [500.0, 2139.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1400.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 4653.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 7051.0, "series": [{"data": [[0.0, 7051.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4653.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 39.36512950094766, "minX": 1.79685678E12, "maxY": 50.0, "series": [{"data": [[1.7968569E12, 49.703174218560704], [1.79685678E12, 39.36512950094766], [1.79685684E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968569E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 99.16666666666667, "minX": 1.0, "maxY": 601.0, "series": [{"data": [[2.0, 498.0], [3.0, 527.0], [4.0, 561.0], [5.0, 582.0], [6.0, 601.0], [7.0, 526.5], [8.0, 293.0], [9.0, 192.42857142857144], [10.0, 197.93333333333337], [11.0, 102.3103448275862], [12.0, 99.16666666666667], [13.0, 132.94444444444446], [14.0, 248.0769230769231], [15.0, 157.03703703703707], [16.0, 194.43749999999997], [17.0, 180.04761904761904], [18.0, 143.42857142857142], [19.0, 151.61111111111111], [20.0, 246.36363636363637], [21.0, 377.69230769230774], [22.0, 439.3333333333333], [23.0, 444.5555555555556], [24.0, 420.91666666666663], [25.0, 341.80000000000007], [26.0, 300.0], [27.0, 440.0625], [28.0, 261.516129032258], [29.0, 176.77777777777774], [30.0, 274.29629629629625], [31.0, 281.1818181818182], [32.0, 297.72222222222223], [33.0, 358.6666666666667], [34.0, 407.6000000000001], [35.0, 290.86206896551727], [36.0, 280.80000000000007], [37.0, 311.5384615384615], [38.0, 295.7037037037037], [39.0, 349.25], [40.0, 456.80952380952385], [41.0, 438.95652173913044], [42.0, 364.1923076923076], [43.0, 335.81481481481484], [44.0, 346.8846153846153], [45.0, 356.29411764705884], [46.0, 468.1428571428571], [47.0, 510.1785714285714], [48.0, 440.4347826086957], [49.0, 414.65], [50.0, 507.1179401993353], [1.0, 478.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.456937799043075, 491.6638755980876]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 4617.083333333333, "minX": 1.79685678E12, "maxY": 818046.5666666667, "series": [{"data": [[1.7968569E12, 563254.95], [1.79685678E12, 216045.96666666667], [1.79685684E12, 818046.5666666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968569E12, 12037.083333333334], [1.79685678E12, 4617.083333333333], [1.79685684E12, 17482.5]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968569E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 388.9930511686669, "minX": 1.79685678E12, "maxY": 520.5917131087933, "series": [{"data": [[1.7968569E12, 520.5917131087933], [1.79685678E12, 388.9930511686669], [1.79685684E12, 498.8615281948618]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968569E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 388.9425142135186, "minX": 1.79685678E12, "maxY": 520.5854131330273, "series": [{"data": [[1.7968569E12, 520.5854131330273], [1.79685678E12, 388.9425142135186], [1.79685684E12, 498.84100767434256]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968569E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79685678E12, "maxY": 7.873025900189526, "series": [{"data": [[1.7968569E12, 0.0], [1.79685678E12, 7.873025900189526], [1.79685684E12, 2.118118118118117]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968569E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 31.0, "minX": 1.79685678E12, "maxY": 1435.0, "series": [{"data": [[1.7968569E12, 1165.0], [1.79685678E12, 1435.0], [1.79685684E12, 1029.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968569E12, 758.0], [1.79685678E12, 663.4000000000005], [1.79685684E12, 703.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968569E12, 1007.4399999999996], [1.79685678E12, 914.2800000000007], [1.79685684E12, 910.1500000000005]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968569E12, 841.0], [1.79685678E12, 763.5999999999999], [1.79685684E12, 803.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968569E12, 311.0], [1.79685678E12, 31.0], [1.79685684E12, 307.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968569E12, 488.0], [1.79685678E12, 377.0], [1.79685684E12, 458.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968569E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 136.5, "minX": 4.0, "maxY": 1013.5, "series": [{"data": [[4.0, 136.5], [48.0, 1013.5], [53.0, 816.0], [55.0, 892.0], [56.0, 851.0], [57.0, 721.0], [58.0, 871.0], [60.0, 622.5], [63.0, 774.5], [62.0, 859.0], [67.0, 570.0], [65.0, 723.0], [66.0, 811.5], [68.0, 198.0], [71.0, 672.0], [74.0, 653.5], [75.0, 533.0], [79.0, 400.0], [76.0, 596.0], [78.0, 421.5], [80.0, 674.0], [85.0, 422.0], [84.0, 569.0], [88.0, 496.5], [91.0, 584.0], [90.0, 513.0], [89.0, 565.0], [94.0, 479.0], [92.0, 616.0], [93.0, 620.0], [95.0, 452.0], [99.0, 539.5], [96.0, 522.0], [98.0, 390.0], [103.0, 442.0], [100.0, 382.5], [101.0, 399.0], [102.0, 532.5], [106.0, 397.5], [105.0, 469.0], [104.0, 436.0], [107.0, 461.5], [110.0, 376.5], [108.0, 494.5], [111.0, 415.0], [109.0, 410.0], [114.0, 401.0], [112.0, 434.0], [113.0, 422.0], [119.0, 347.5], [117.0, 409.0], [118.0, 393.5], [116.0, 399.5], [122.0, 416.0], [123.0, 394.0], [120.0, 413.5], [121.0, 411.0], [126.0, 395.5], [127.0, 410.0], [124.0, 404.5], [132.0, 370.0], [135.0, 370.0], [128.0, 367.0], [129.0, 380.0], [136.0, 352.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 136.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 136.5, "minX": 4.0, "maxY": 1013.5, "series": [{"data": [[4.0, 136.5], [48.0, 1013.5], [53.0, 816.0], [55.0, 892.0], [56.0, 851.0], [57.0, 721.0], [58.0, 871.0], [60.0, 622.5], [63.0, 774.5], [62.0, 859.0], [67.0, 570.0], [65.0, 723.0], [66.0, 811.5], [68.0, 198.0], [71.0, 672.0], [74.0, 653.5], [75.0, 533.0], [79.0, 400.0], [76.0, 596.0], [78.0, 421.5], [80.0, 673.5], [85.0, 422.0], [84.0, 569.0], [88.0, 496.5], [91.0, 584.0], [90.0, 513.0], [89.0, 565.0], [94.0, 479.0], [92.0, 616.0], [93.0, 620.0], [95.0, 452.0], [99.0, 539.5], [96.0, 522.0], [98.0, 390.0], [103.0, 442.0], [100.0, 382.5], [101.0, 399.0], [102.0, 532.5], [106.0, 397.5], [105.0, 469.0], [104.0, 436.0], [107.0, 461.5], [110.0, 376.5], [108.0, 494.5], [111.0, 415.0], [109.0, 410.0], [114.0, 401.0], [112.0, 434.0], [113.0, 422.0], [119.0, 347.5], [117.0, 409.0], [118.0, 393.5], [116.0, 399.5], [122.0, 416.0], [123.0, 394.0], [120.0, 413.5], [121.0, 411.0], [126.0, 395.5], [127.0, 410.0], [124.0, 404.5], [132.0, 370.0], [135.0, 370.0], [128.0, 367.0], [129.0, 380.0], [136.0, 352.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 136.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 27.216666666666665, "minX": 1.79685678E12, "maxY": 99.9, "series": [{"data": [[1.7968569E12, 67.95], [1.79685678E12, 27.216666666666665], [1.79685684E12, 99.9]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968569E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 26.383333333333333, "minX": 1.79685678E12, "maxY": 99.9, "series": [{"data": [[1.7968569E12, 68.78333333333333], [1.79685678E12, 26.383333333333333], [1.79685684E12, 99.9]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968569E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 26.383333333333333, "minX": 1.79685678E12, "maxY": 99.9, "series": [{"data": [[1.7968569E12, 68.78333333333333], [1.79685678E12, 26.383333333333333], [1.79685684E12, 99.9]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968569E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 26.383333333333333, "minX": 1.79685678E12, "maxY": 99.9, "series": [{"data": [[1.7968569E12, 68.78333333333333], [1.79685678E12, 26.383333333333333], [1.79685684E12, 99.9]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968569E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

