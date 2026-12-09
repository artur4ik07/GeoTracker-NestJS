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
        data: {"result": {"minY": 24.0, "minX": 0.0, "maxY": 1321.0, "series": [{"data": [[0.0, 24.0], [0.1, 49.0], [0.2, 58.0], [0.3, 64.0], [0.4, 68.0], [0.5, 72.0], [0.6, 76.0], [0.7, 80.0], [0.8, 86.0], [0.9, 92.0], [1.0, 98.0], [1.1, 105.0], [1.2, 110.0], [1.3, 117.0], [1.4, 126.0], [1.5, 138.0], [1.6, 143.0], [1.7, 152.0], [1.8, 157.0], [1.9, 163.0], [2.0, 168.0], [2.1, 176.0], [2.2, 184.0], [2.3, 192.0], [2.4, 201.0], [2.5, 212.0], [2.6, 222.0], [2.7, 228.0], [2.8, 240.0], [2.9, 259.0], [3.0, 267.0], [3.1, 272.0], [3.2, 279.0], [3.3, 284.0], [3.4, 289.0], [3.5, 294.0], [3.6, 296.0], [3.7, 298.0], [3.8, 300.0], [3.9, 301.0], [4.0, 303.0], [4.1, 308.0], [4.2, 309.0], [4.3, 311.0], [4.4, 311.0], [4.5, 313.0], [4.6, 314.0], [4.7, 315.0], [4.8, 317.0], [4.9, 317.0], [5.0, 318.0], [5.1, 320.0], [5.2, 320.0], [5.3, 321.0], [5.4, 322.0], [5.5, 322.0], [5.6, 323.0], [5.7, 324.0], [5.8, 325.0], [5.9, 325.0], [6.0, 326.0], [6.1, 326.0], [6.2, 327.0], [6.3, 327.0], [6.4, 327.0], [6.5, 328.0], [6.6, 328.0], [6.7, 329.0], [6.8, 329.0], [6.9, 330.0], [7.0, 330.0], [7.1, 330.0], [7.2, 331.0], [7.3, 332.0], [7.4, 332.0], [7.5, 332.0], [7.6, 333.0], [7.7, 333.0], [7.8, 333.0], [7.9, 334.0], [8.0, 334.0], [8.1, 334.0], [8.2, 335.0], [8.3, 335.0], [8.4, 336.0], [8.5, 336.0], [8.6, 336.0], [8.7, 336.0], [8.8, 337.0], [8.9, 337.0], [9.0, 337.0], [9.1, 337.0], [9.2, 338.0], [9.3, 338.0], [9.4, 338.0], [9.5, 339.0], [9.6, 339.0], [9.7, 339.0], [9.8, 340.0], [9.9, 340.0], [10.0, 340.0], [10.1, 341.0], [10.2, 341.0], [10.3, 341.0], [10.4, 342.0], [10.5, 342.0], [10.6, 342.0], [10.7, 342.0], [10.8, 343.0], [10.9, 343.0], [11.0, 343.0], [11.1, 344.0], [11.2, 344.0], [11.3, 344.0], [11.4, 345.0], [11.5, 345.0], [11.6, 345.0], [11.7, 346.0], [11.8, 346.0], [11.9, 346.0], [12.0, 346.0], [12.1, 347.0], [12.2, 347.0], [12.3, 347.0], [12.4, 347.0], [12.5, 348.0], [12.6, 348.0], [12.7, 348.0], [12.8, 349.0], [12.9, 349.0], [13.0, 349.0], [13.1, 349.0], [13.2, 350.0], [13.3, 350.0], [13.4, 350.0], [13.5, 350.0], [13.6, 351.0], [13.7, 351.0], [13.8, 351.0], [13.9, 351.0], [14.0, 352.0], [14.1, 352.0], [14.2, 352.0], [14.3, 352.0], [14.4, 352.0], [14.5, 353.0], [14.6, 353.0], [14.7, 353.0], [14.8, 353.0], [14.9, 354.0], [15.0, 354.0], [15.1, 354.0], [15.2, 354.0], [15.3, 354.0], [15.4, 355.0], [15.5, 355.0], [15.6, 355.0], [15.7, 355.0], [15.8, 355.0], [15.9, 355.0], [16.0, 356.0], [16.1, 356.0], [16.2, 356.0], [16.3, 356.0], [16.4, 356.0], [16.5, 357.0], [16.6, 357.0], [16.7, 357.0], [16.8, 357.0], [16.9, 357.0], [17.0, 358.0], [17.1, 358.0], [17.2, 358.0], [17.3, 358.0], [17.4, 358.0], [17.5, 359.0], [17.6, 359.0], [17.7, 359.0], [17.8, 359.0], [17.9, 359.0], [18.0, 359.0], [18.1, 359.0], [18.2, 360.0], [18.3, 360.0], [18.4, 360.0], [18.5, 360.0], [18.6, 360.0], [18.7, 360.0], [18.8, 361.0], [18.9, 361.0], [19.0, 361.0], [19.1, 361.0], [19.2, 361.0], [19.3, 361.0], [19.4, 361.0], [19.5, 361.0], [19.6, 362.0], [19.7, 362.0], [19.8, 362.0], [19.9, 362.0], [20.0, 362.0], [20.1, 362.0], [20.2, 362.0], [20.3, 363.0], [20.4, 363.0], [20.5, 363.0], [20.6, 363.0], [20.7, 363.0], [20.8, 363.0], [20.9, 364.0], [21.0, 364.0], [21.1, 364.0], [21.2, 364.0], [21.3, 364.0], [21.4, 364.0], [21.5, 364.0], [21.6, 365.0], [21.7, 365.0], [21.8, 365.0], [21.9, 365.0], [22.0, 365.0], [22.1, 366.0], [22.2, 366.0], [22.3, 366.0], [22.4, 366.0], [22.5, 366.0], [22.6, 367.0], [22.7, 367.0], [22.8, 367.0], [22.9, 367.0], [23.0, 367.0], [23.1, 367.0], [23.2, 368.0], [23.3, 368.0], [23.4, 368.0], [23.5, 368.0], [23.6, 368.0], [23.7, 369.0], [23.8, 369.0], [23.9, 369.0], [24.0, 369.0], [24.1, 369.0], [24.2, 370.0], [24.3, 370.0], [24.4, 370.0], [24.5, 370.0], [24.6, 370.0], [24.7, 370.0], [24.8, 370.0], [24.9, 371.0], [25.0, 371.0], [25.1, 371.0], [25.2, 371.0], [25.3, 371.0], [25.4, 371.0], [25.5, 372.0], [25.6, 372.0], [25.7, 372.0], [25.8, 372.0], [25.9, 372.0], [26.0, 372.0], [26.1, 372.0], [26.2, 373.0], [26.3, 373.0], [26.4, 373.0], [26.5, 373.0], [26.6, 373.0], [26.7, 374.0], [26.8, 374.0], [26.9, 374.0], [27.0, 374.0], [27.1, 374.0], [27.2, 375.0], [27.3, 375.0], [27.4, 375.0], [27.5, 375.0], [27.6, 375.0], [27.7, 375.0], [27.8, 376.0], [27.9, 376.0], [28.0, 376.0], [28.1, 376.0], [28.2, 376.0], [28.3, 376.0], [28.4, 376.0], [28.5, 377.0], [28.6, 377.0], [28.7, 377.0], [28.8, 377.0], [28.9, 377.0], [29.0, 377.0], [29.1, 377.0], [29.2, 378.0], [29.3, 378.0], [29.4, 378.0], [29.5, 378.0], [29.6, 378.0], [29.7, 378.0], [29.8, 379.0], [29.9, 379.0], [30.0, 379.0], [30.1, 379.0], [30.2, 380.0], [30.3, 380.0], [30.4, 380.0], [30.5, 380.0], [30.6, 380.0], [30.7, 380.0], [30.8, 381.0], [30.9, 381.0], [31.0, 381.0], [31.1, 381.0], [31.2, 381.0], [31.3, 382.0], [31.4, 382.0], [31.5, 382.0], [31.6, 382.0], [31.7, 382.0], [31.8, 383.0], [31.9, 383.0], [32.0, 383.0], [32.1, 383.0], [32.2, 383.0], [32.3, 384.0], [32.4, 384.0], [32.5, 384.0], [32.6, 384.0], [32.7, 385.0], [32.8, 385.0], [32.9, 385.0], [33.0, 385.0], [33.1, 385.0], [33.2, 386.0], [33.3, 386.0], [33.4, 386.0], [33.5, 386.0], [33.6, 386.0], [33.7, 386.0], [33.8, 387.0], [33.9, 387.0], [34.0, 387.0], [34.1, 387.0], [34.2, 387.0], [34.3, 388.0], [34.4, 388.0], [34.5, 388.0], [34.6, 388.0], [34.7, 388.0], [34.8, 389.0], [34.9, 389.0], [35.0, 389.0], [35.1, 389.0], [35.2, 390.0], [35.3, 390.0], [35.4, 390.0], [35.5, 390.0], [35.6, 391.0], [35.7, 391.0], [35.8, 391.0], [35.9, 391.0], [36.0, 392.0], [36.1, 392.0], [36.2, 392.0], [36.3, 393.0], [36.4, 393.0], [36.5, 393.0], [36.6, 394.0], [36.7, 394.0], [36.8, 394.0], [36.9, 395.0], [37.0, 395.0], [37.1, 395.0], [37.2, 395.0], [37.3, 396.0], [37.4, 396.0], [37.5, 396.0], [37.6, 397.0], [37.7, 397.0], [37.8, 397.0], [37.9, 398.0], [38.0, 398.0], [38.1, 398.0], [38.2, 399.0], [38.3, 399.0], [38.4, 399.0], [38.5, 399.0], [38.6, 400.0], [38.7, 400.0], [38.8, 400.0], [38.9, 400.0], [39.0, 401.0], [39.1, 401.0], [39.2, 401.0], [39.3, 402.0], [39.4, 402.0], [39.5, 402.0], [39.6, 402.0], [39.7, 402.0], [39.8, 403.0], [39.9, 403.0], [40.0, 403.0], [40.1, 404.0], [40.2, 404.0], [40.3, 404.0], [40.4, 404.0], [40.5, 405.0], [40.6, 405.0], [40.7, 406.0], [40.8, 406.0], [40.9, 406.0], [41.0, 406.0], [41.1, 407.0], [41.2, 407.0], [41.3, 407.0], [41.4, 407.0], [41.5, 408.0], [41.6, 408.0], [41.7, 408.0], [41.8, 409.0], [41.9, 409.0], [42.0, 409.0], [42.1, 410.0], [42.2, 410.0], [42.3, 410.0], [42.4, 411.0], [42.5, 411.0], [42.6, 411.0], [42.7, 412.0], [42.8, 412.0], [42.9, 412.0], [43.0, 413.0], [43.1, 413.0], [43.2, 413.0], [43.3, 414.0], [43.4, 414.0], [43.5, 415.0], [43.6, 415.0], [43.7, 415.0], [43.8, 416.0], [43.9, 416.0], [44.0, 416.0], [44.1, 417.0], [44.2, 417.0], [44.3, 417.0], [44.4, 417.0], [44.5, 418.0], [44.6, 418.0], [44.7, 419.0], [44.8, 419.0], [44.9, 419.0], [45.0, 420.0], [45.1, 420.0], [45.2, 421.0], [45.3, 421.0], [45.4, 421.0], [45.5, 422.0], [45.6, 422.0], [45.7, 423.0], [45.8, 423.0], [45.9, 424.0], [46.0, 425.0], [46.1, 425.0], [46.2, 426.0], [46.3, 426.0], [46.4, 427.0], [46.5, 427.0], [46.6, 428.0], [46.7, 429.0], [46.8, 430.0], [46.9, 430.0], [47.0, 431.0], [47.1, 432.0], [47.2, 432.0], [47.3, 432.0], [47.4, 433.0], [47.5, 434.0], [47.6, 434.0], [47.7, 434.0], [47.8, 435.0], [47.9, 435.0], [48.0, 436.0], [48.1, 436.0], [48.2, 437.0], [48.3, 437.0], [48.4, 438.0], [48.5, 438.0], [48.6, 439.0], [48.7, 439.0], [48.8, 440.0], [48.9, 440.0], [49.0, 441.0], [49.1, 442.0], [49.2, 442.0], [49.3, 443.0], [49.4, 443.0], [49.5, 444.0], [49.6, 444.0], [49.7, 444.0], [49.8, 445.0], [49.9, 446.0], [50.0, 446.0], [50.1, 447.0], [50.2, 447.0], [50.3, 448.0], [50.4, 448.0], [50.5, 449.0], [50.6, 450.0], [50.7, 450.0], [50.8, 451.0], [50.9, 451.0], [51.0, 451.0], [51.1, 452.0], [51.2, 453.0], [51.3, 453.0], [51.4, 454.0], [51.5, 454.0], [51.6, 455.0], [51.7, 455.0], [51.8, 455.0], [51.9, 456.0], [52.0, 456.0], [52.1, 457.0], [52.2, 457.0], [52.3, 458.0], [52.4, 458.0], [52.5, 459.0], [52.6, 459.0], [52.7, 460.0], [52.8, 460.0], [52.9, 461.0], [53.0, 461.0], [53.1, 461.0], [53.2, 462.0], [53.3, 462.0], [53.4, 463.0], [53.5, 463.0], [53.6, 463.0], [53.7, 464.0], [53.8, 465.0], [53.9, 465.0], [54.0, 466.0], [54.1, 466.0], [54.2, 467.0], [54.3, 467.0], [54.4, 468.0], [54.5, 468.0], [54.6, 469.0], [54.7, 470.0], [54.8, 470.0], [54.9, 471.0], [55.0, 471.0], [55.1, 471.0], [55.2, 472.0], [55.3, 472.0], [55.4, 473.0], [55.5, 474.0], [55.6, 475.0], [55.7, 475.0], [55.8, 476.0], [55.9, 476.0], [56.0, 477.0], [56.1, 477.0], [56.2, 478.0], [56.3, 478.0], [56.4, 478.0], [56.5, 479.0], [56.6, 480.0], [56.7, 480.0], [56.8, 481.0], [56.9, 481.0], [57.0, 482.0], [57.1, 483.0], [57.2, 483.0], [57.3, 484.0], [57.4, 484.0], [57.5, 485.0], [57.6, 485.0], [57.7, 486.0], [57.8, 486.0], [57.9, 487.0], [58.0, 487.0], [58.1, 488.0], [58.2, 489.0], [58.3, 489.0], [58.4, 489.0], [58.5, 490.0], [58.6, 491.0], [58.7, 491.0], [58.8, 492.0], [58.9, 493.0], [59.0, 493.0], [59.1, 494.0], [59.2, 494.0], [59.3, 495.0], [59.4, 495.0], [59.5, 496.0], [59.6, 496.0], [59.7, 497.0], [59.8, 498.0], [59.9, 498.0], [60.0, 499.0], [60.1, 499.0], [60.2, 499.0], [60.3, 500.0], [60.4, 500.0], [60.5, 501.0], [60.6, 501.0], [60.7, 501.0], [60.8, 502.0], [60.9, 502.0], [61.0, 503.0], [61.1, 503.0], [61.2, 503.0], [61.3, 504.0], [61.4, 504.0], [61.5, 504.0], [61.6, 505.0], [61.7, 505.0], [61.8, 506.0], [61.9, 506.0], [62.0, 506.0], [62.1, 507.0], [62.2, 507.0], [62.3, 508.0], [62.4, 508.0], [62.5, 508.0], [62.6, 509.0], [62.7, 509.0], [62.8, 509.0], [62.9, 510.0], [63.0, 510.0], [63.1, 510.0], [63.2, 510.0], [63.3, 511.0], [63.4, 511.0], [63.5, 511.0], [63.6, 512.0], [63.7, 512.0], [63.8, 512.0], [63.9, 512.0], [64.0, 513.0], [64.1, 513.0], [64.2, 514.0], [64.3, 514.0], [64.4, 514.0], [64.5, 514.0], [64.6, 515.0], [64.7, 515.0], [64.8, 515.0], [64.9, 516.0], [65.0, 516.0], [65.1, 516.0], [65.2, 517.0], [65.3, 517.0], [65.4, 517.0], [65.5, 517.0], [65.6, 518.0], [65.7, 518.0], [65.8, 518.0], [65.9, 519.0], [66.0, 519.0], [66.1, 519.0], [66.2, 520.0], [66.3, 520.0], [66.4, 521.0], [66.5, 521.0], [66.6, 521.0], [66.7, 522.0], [66.8, 522.0], [66.9, 522.0], [67.0, 523.0], [67.1, 523.0], [67.2, 524.0], [67.3, 524.0], [67.4, 524.0], [67.5, 524.0], [67.6, 525.0], [67.7, 525.0], [67.8, 526.0], [67.9, 526.0], [68.0, 526.0], [68.1, 526.0], [68.2, 526.0], [68.3, 527.0], [68.4, 527.0], [68.5, 527.0], [68.6, 528.0], [68.7, 528.0], [68.8, 528.0], [68.9, 529.0], [69.0, 529.0], [69.1, 529.0], [69.2, 530.0], [69.3, 530.0], [69.4, 530.0], [69.5, 531.0], [69.6, 531.0], [69.7, 531.0], [69.8, 531.0], [69.9, 532.0], [70.0, 532.0], [70.1, 532.0], [70.2, 533.0], [70.3, 533.0], [70.4, 533.0], [70.5, 534.0], [70.6, 534.0], [70.7, 535.0], [70.8, 535.0], [70.9, 535.0], [71.0, 535.0], [71.1, 536.0], [71.2, 536.0], [71.3, 536.0], [71.4, 537.0], [71.5, 537.0], [71.6, 537.0], [71.7, 537.0], [71.8, 538.0], [71.9, 538.0], [72.0, 538.0], [72.1, 538.0], [72.2, 539.0], [72.3, 539.0], [72.4, 539.0], [72.5, 540.0], [72.6, 540.0], [72.7, 540.0], [72.8, 541.0], [72.9, 541.0], [73.0, 541.0], [73.1, 541.0], [73.2, 542.0], [73.3, 542.0], [73.4, 542.0], [73.5, 543.0], [73.6, 543.0], [73.7, 544.0], [73.8, 544.0], [73.9, 544.0], [74.0, 545.0], [74.1, 545.0], [74.2, 545.0], [74.3, 546.0], [74.4, 546.0], [74.5, 546.0], [74.6, 547.0], [74.7, 547.0], [74.8, 547.0], [74.9, 548.0], [75.0, 548.0], [75.1, 548.0], [75.2, 549.0], [75.3, 549.0], [75.4, 549.0], [75.5, 550.0], [75.6, 550.0], [75.7, 550.0], [75.8, 551.0], [75.9, 552.0], [76.0, 552.0], [76.1, 553.0], [76.2, 553.0], [76.3, 553.0], [76.4, 554.0], [76.5, 554.0], [76.6, 555.0], [76.7, 555.0], [76.8, 556.0], [76.9, 557.0], [77.0, 557.0], [77.1, 558.0], [77.2, 558.0], [77.3, 559.0], [77.4, 559.0], [77.5, 560.0], [77.6, 560.0], [77.7, 561.0], [77.8, 561.0], [77.9, 562.0], [78.0, 563.0], [78.1, 564.0], [78.2, 564.0], [78.3, 565.0], [78.4, 565.0], [78.5, 566.0], [78.6, 566.0], [78.7, 567.0], [78.8, 568.0], [78.9, 569.0], [79.0, 569.0], [79.1, 570.0], [79.2, 571.0], [79.3, 572.0], [79.4, 572.0], [79.5, 573.0], [79.6, 574.0], [79.7, 574.0], [79.8, 575.0], [79.9, 576.0], [80.0, 576.0], [80.1, 577.0], [80.2, 578.0], [80.3, 579.0], [80.4, 580.0], [80.5, 580.0], [80.6, 581.0], [80.7, 582.0], [80.8, 582.0], [80.9, 583.0], [81.0, 583.0], [81.1, 584.0], [81.2, 585.0], [81.3, 585.0], [81.4, 586.0], [81.5, 587.0], [81.6, 589.0], [81.7, 589.0], [81.8, 590.0], [81.9, 591.0], [82.0, 592.0], [82.1, 593.0], [82.2, 594.0], [82.3, 595.0], [82.4, 596.0], [82.5, 597.0], [82.6, 598.0], [82.7, 598.0], [82.8, 599.0], [82.9, 600.0], [83.0, 600.0], [83.1, 601.0], [83.2, 602.0], [83.3, 603.0], [83.4, 604.0], [83.5, 604.0], [83.6, 605.0], [83.7, 605.0], [83.8, 606.0], [83.9, 607.0], [84.0, 608.0], [84.1, 609.0], [84.2, 609.0], [84.3, 610.0], [84.4, 611.0], [84.5, 611.0], [84.6, 612.0], [84.7, 613.0], [84.8, 613.0], [84.9, 614.0], [85.0, 616.0], [85.1, 617.0], [85.2, 617.0], [85.3, 618.0], [85.4, 619.0], [85.5, 619.0], [85.6, 620.0], [85.7, 620.0], [85.8, 621.0], [85.9, 622.0], [86.0, 622.0], [86.1, 623.0], [86.2, 624.0], [86.3, 625.0], [86.4, 626.0], [86.5, 626.0], [86.6, 627.0], [86.7, 628.0], [86.8, 628.0], [86.9, 629.0], [87.0, 630.0], [87.1, 631.0], [87.2, 633.0], [87.3, 634.0], [87.4, 635.0], [87.5, 636.0], [87.6, 637.0], [87.7, 638.0], [87.8, 639.0], [87.9, 640.0], [88.0, 642.0], [88.1, 643.0], [88.2, 645.0], [88.3, 646.0], [88.4, 647.0], [88.5, 648.0], [88.6, 649.0], [88.7, 650.0], [88.8, 652.0], [88.9, 653.0], [89.0, 655.0], [89.1, 657.0], [89.2, 658.0], [89.3, 660.0], [89.4, 662.0], [89.5, 664.0], [89.6, 666.0], [89.7, 667.0], [89.8, 669.0], [89.9, 671.0], [90.0, 672.0], [90.1, 674.0], [90.2, 675.0], [90.3, 676.0], [90.4, 678.0], [90.5, 681.0], [90.6, 682.0], [90.7, 684.0], [90.8, 685.0], [90.9, 687.0], [91.0, 688.0], [91.1, 690.0], [91.2, 692.0], [91.3, 693.0], [91.4, 695.0], [91.5, 697.0], [91.6, 698.0], [91.7, 700.0], [91.8, 702.0], [91.9, 703.0], [92.0, 706.0], [92.1, 708.0], [92.2, 711.0], [92.3, 713.0], [92.4, 715.0], [92.5, 718.0], [92.6, 720.0], [92.7, 721.0], [92.8, 724.0], [92.9, 726.0], [93.0, 729.0], [93.1, 732.0], [93.2, 734.0], [93.3, 736.0], [93.4, 737.0], [93.5, 739.0], [93.6, 740.0], [93.7, 741.0], [93.8, 742.0], [93.9, 744.0], [94.0, 746.0], [94.1, 748.0], [94.2, 749.0], [94.3, 752.0], [94.4, 753.0], [94.5, 754.0], [94.6, 756.0], [94.7, 758.0], [94.8, 759.0], [94.9, 761.0], [95.0, 762.0], [95.1, 765.0], [95.2, 768.0], [95.3, 771.0], [95.4, 775.0], [95.5, 779.0], [95.6, 781.0], [95.7, 784.0], [95.8, 788.0], [95.9, 792.0], [96.0, 795.0], [96.1, 799.0], [96.2, 802.0], [96.3, 806.0], [96.4, 810.0], [96.5, 813.0], [96.6, 816.0], [96.7, 819.0], [96.8, 822.0], [96.9, 823.0], [97.0, 827.0], [97.1, 830.0], [97.2, 833.0], [97.3, 836.0], [97.4, 840.0], [97.5, 842.0], [97.6, 845.0], [97.7, 849.0], [97.8, 852.0], [97.9, 854.0], [98.0, 858.0], [98.1, 864.0], [98.2, 870.0], [98.3, 875.0], [98.4, 880.0], [98.5, 883.0], [98.6, 886.0], [98.7, 890.0], [98.8, 892.0], [98.9, 895.0], [99.0, 898.0], [99.1, 902.0], [99.2, 906.0], [99.3, 912.0], [99.4, 920.0], [99.5, 924.0], [99.6, 931.0], [99.7, 935.0], [99.8, 941.0], [99.9, 944.0], [100.0, 1321.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 4220.0, "series": [{"data": [[0.0, 127.0], [600.0, 1072.0], [300.0, 4220.0], [1200.0, 1.0], [1300.0, 1.0], [700.0, 539.0], [400.0, 2636.0], [200.0, 167.0], [100.0, 164.0], [800.0, 353.0], [900.0, 116.0], [500.0, 2745.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1300.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 4797.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 7344.0, "series": [{"data": [[0.0, 7344.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4797.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 45.127361190612554, "minX": 1.79684412E12, "maxY": 50.0, "series": [{"data": [[1.79684412E12, 45.127361190612554], [1.79684424E12, 49.54102660172348], [1.79684418E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684424E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 89.34482758620692, "minX": 1.0, "maxY": 624.0, "series": [{"data": [[2.0, 558.0], [3.0, 624.0], [4.0, 522.0], [5.0, 524.0], [6.0, 532.0], [7.0, 471.0], [8.0, 204.68421052631578], [9.0, 146.0], [10.0, 152.1875], [11.0, 118.35714285714285], [12.0, 99.09999999999998], [13.0, 89.34482758620692], [14.0, 93.55555555555556], [15.0, 160.66666666666666], [16.0, 214.52941176470586], [17.0, 212.66666666666666], [18.0, 152.2758620689655], [19.0, 215.3], [20.0, 252.5], [21.0, 172.22222222222223], [22.0, 221.21052631578945], [23.0, 340.1], [24.0, 440.83333333333337], [25.0, 326.0], [26.0, 241.8333333333333], [27.0, 216.4545454545455], [28.0, 270.4375], [29.0, 369.75], [30.0, 525.7], [31.0, 562.3125], [32.0, 505.53846153846155], [33.0, 523.5], [34.0, 459.79166666666663], [35.0, 299.65000000000003], [36.0, 397.2142857142857], [37.0, 394.0], [38.0, 319.0], [39.0, 311.1851851851853], [40.0, 294.49999999999994], [41.0, 410.5625], [42.0, 503.0769230769231], [43.0, 593.4374999999998], [44.0, 519.4782608695652], [45.0, 455.00000000000006], [46.0, 497.47999999999996], [47.0, 429.19999999999993], [48.0, 380.08333333333337], [49.0, 443.3333333333333], [50.0, 486.5531219641427], [1.0, 555.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.49682892677718, 474.1858166543127]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 7784.583333333333, "minX": 1.79684412E12, "maxY": 815870.9666666667, "series": [{"data": [[1.79684412E12, 476855.93333333335], [1.79684424E12, 364261.3333333333], [1.79684418E12, 815870.9666666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684412E12, 10190.833333333334], [1.79684424E12, 7784.583333333333], [1.79684418E12, 17435.833333333332]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684424E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 423.37550085861426, "minX": 1.79684412E12, "maxY": 499.7300100368007, "series": [{"data": [[1.79684412E12, 423.37550085861426], [1.79684424E12, 483.48819782690157], [1.79684418E12, 499.7300100368007]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684424E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 423.3342873497433, "minX": 1.79684412E12, "maxY": 499.7181331549017, "series": [{"data": [[1.79684412E12, 423.3342873497433], [1.79684424E12, 483.4803297115023], [1.79684418E12, 499.7181331549017]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684424E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79684412E12, "maxY": 3.8840870062965274, "series": [{"data": [[1.79684412E12, 3.8840870062965274], [1.79684424E12, 0.0], [1.79684418E12, 2.45567079290733]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684424E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 24.0, "minX": 1.79684412E12, "maxY": 1321.0, "series": [{"data": [[1.79684412E12, 972.0], [1.79684424E12, 944.0], [1.79684418E12, 1321.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684412E12, 599.0], [1.79684424E12, 693.0], [1.79684418E12, 703.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684412E12, 847.1500000000005], [1.79684424E12, 883.9000000000005], [1.79684418E12, 919.21]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684412E12, 682.0], [1.79684424E12, 781.0], [1.79684418E12, 803.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684412E12, 24.0], [1.79684424E12, 307.0], [1.79684418E12, 276.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684412E12, 404.0], [1.79684424E12, 432.0], [1.79684418E12, 476.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684424E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 77.0, "minX": 33.0, "maxY": 880.0, "series": [{"data": [[33.0, 106.0], [54.0, 713.5], [58.0, 773.0], [60.0, 832.5], [61.0, 825.0], [63.0, 663.0], [62.0, 773.0], [64.0, 729.0], [66.0, 540.0], [70.0, 691.5], [71.0, 727.0], [74.0, 628.5], [72.0, 489.0], [79.0, 496.0], [78.0, 533.5], [76.0, 864.5], [77.0, 880.0], [83.0, 392.5], [82.0, 675.5], [80.0, 597.5], [81.0, 505.0], [86.0, 516.0], [85.0, 580.0], [84.0, 698.5], [87.0, 361.0], [89.0, 190.5], [88.0, 519.5], [91.0, 436.5], [90.0, 457.0], [92.0, 551.5], [93.0, 465.0], [98.0, 460.0], [97.0, 516.5], [96.0, 475.0], [99.0, 631.0], [101.0, 458.0], [103.0, 499.0], [100.0, 474.5], [102.0, 491.5], [106.0, 509.5], [105.0, 461.0], [107.0, 504.0], [104.0, 460.0], [109.0, 389.0], [111.0, 410.0], [108.0, 460.5], [110.0, 431.5], [112.0, 504.5], [114.0, 404.0], [115.0, 435.5], [113.0, 443.0], [118.0, 388.0], [116.0, 386.0], [119.0, 451.5], [117.0, 426.0], [121.0, 387.0], [120.0, 398.0], [123.0, 394.0], [122.0, 402.0], [127.0, 77.0], [126.0, 398.5], [124.0, 389.5], [132.0, 384.0], [128.0, 369.0], [129.0, 370.0], [134.0, 355.0], [138.0, 347.5], [139.0, 358.0], [140.0, 341.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 140.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 77.0, "minX": 33.0, "maxY": 880.0, "series": [{"data": [[33.0, 106.0], [54.0, 713.5], [58.0, 773.0], [60.0, 832.5], [61.0, 825.0], [63.0, 663.0], [62.0, 773.0], [64.0, 729.0], [66.0, 540.0], [70.0, 691.5], [71.0, 727.0], [74.0, 628.5], [72.0, 489.0], [79.0, 496.0], [78.0, 533.5], [76.0, 864.5], [77.0, 880.0], [83.0, 392.5], [82.0, 675.5], [80.0, 597.5], [81.0, 505.0], [86.0, 516.0], [85.0, 580.0], [84.0, 698.5], [87.0, 361.0], [89.0, 190.5], [88.0, 519.5], [91.0, 436.5], [90.0, 457.0], [92.0, 551.5], [93.0, 465.0], [98.0, 460.0], [97.0, 516.5], [96.0, 475.0], [99.0, 631.0], [101.0, 458.0], [103.0, 499.0], [100.0, 474.5], [102.0, 491.5], [106.0, 509.5], [105.0, 461.0], [107.0, 504.0], [104.0, 460.0], [109.0, 389.0], [111.0, 410.0], [108.0, 460.5], [110.0, 431.5], [112.0, 504.5], [114.0, 404.0], [115.0, 435.5], [113.0, 443.0], [118.0, 388.0], [116.0, 386.0], [119.0, 451.0], [117.0, 426.0], [121.0, 387.0], [120.0, 398.0], [123.0, 394.0], [122.0, 402.0], [127.0, 77.0], [126.0, 398.5], [124.0, 389.5], [132.0, 384.0], [128.0, 369.0], [129.0, 370.0], [134.0, 355.0], [138.0, 347.0], [139.0, 358.0], [140.0, 341.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 140.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 43.65, "minX": 1.79684412E12, "maxY": 99.65, "series": [{"data": [[1.79684412E12, 59.05], [1.79684424E12, 43.65], [1.79684418E12, 99.65]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684424E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 44.483333333333334, "minX": 1.79684412E12, "maxY": 99.63333333333334, "series": [{"data": [[1.79684412E12, 58.233333333333334], [1.79684424E12, 44.483333333333334], [1.79684418E12, 99.63333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684424E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 44.483333333333334, "minX": 1.79684412E12, "maxY": 99.63333333333334, "series": [{"data": [[1.79684412E12, 58.233333333333334], [1.79684424E12, 44.483333333333334], [1.79684418E12, 99.63333333333334]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684424E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 44.483333333333334, "minX": 1.79684412E12, "maxY": 99.63333333333334, "series": [{"data": [[1.79684412E12, 58.233333333333334], [1.79684424E12, 44.483333333333334], [1.79684418E12, 99.63333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684424E12, "title": "Total Transactions Per Second"}},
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

